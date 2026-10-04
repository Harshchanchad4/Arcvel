import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// Every page except /api/contact is prerendered at build time and nothing uses
// revalidation, so the prerendered HTML/RSC is served straight from Workers
// static assets. Cache interception answers those hits before the Next.js
// server loads, which keeps requests well under the free plan's CPU limit.
export default defineCloudflareConfig({
	incrementalCache: staticAssetsIncrementalCache,
	enableCacheInterception: true,
});
