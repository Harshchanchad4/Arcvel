// Safety net for the form endpoints. Before a visitor is told their brief or
// application was sent, it is written to the LEADS KV namespace; once the
// Google Sheet has it, the copy is deleted. So LEADS only ever holds
// submissions that never reached the sheet: list it to recover them.
//
//   npx wrangler kv key list --binding LEADS --remote
//   npx wrangler kv key get <key> --binding LEADS --remote
//
// The binding is declared in wrangler.jsonc without an id; Wrangler creates
// the namespace on the first deploy. Where it isn't bound (plain `next dev`),
// these helpers do nothing and the sheet webhook is the only path, as before.
import { getCloudflareContext } from '@opennextjs/cloudflare'

type LeadStore = {
  put(key: string, value: string, options?: { expirationTtl?: number }): Promise<void>
  delete(key: string): Promise<void>
}

declare global {
  interface CloudflareEnv {
    LEADS?: LeadStore
  }
}

// Long enough to notice and recover a failure, short enough that personal
// data (and CVs) don't sit in KV indefinitely.
const TTL_SECONDS = 60 * 60 * 24 * 60 // 60 days

async function store(): Promise<LeadStore | undefined> {
  try {
    return (await getCloudflareContext({ async: true })).env.LEADS
  } catch {
    return undefined
  }
}

// Saves the submission and returns its key, or null if it couldn't be saved.
// Never throws: a backup failure must not block the submission itself.
export async function backupLead(kind: 'contact' | 'application', data: unknown): Promise<string | null> {
  const kv = await store()
  if (!kv) return null
  // Timestamp first so `kv key list` comes back in submission order.
  const key = `${kind}:${new Date().toISOString()}:${crypto.randomUUID().slice(0, 8)}`
  try {
    await kv.put(key, JSON.stringify(data), { expirationTtl: TTL_SECONDS })
    return key
  } catch (err) {
    console.error('Lead backup write failed', err)
    return null
  }
}

// Called once the sheet has the submission.
export async function clearLeadBackup(key: string | null): Promise<void> {
  if (!key) return
  const kv = await store()
  try {
    await kv?.delete(key)
  } catch (err) {
    // Harmless: the copy expires on its own.
    console.warn('Lead backup delete failed', key, err)
  }
}
