import { pageMetadata } from '@/lib/metadata'
import { PageHero, SiteShell } from '@/components/site'
export const metadata=pageMetadata('Terms of Service','The terms for using arcvel.tech, the website of arcvel AI Solutions.','/terms')
const sections: [string, string][] = [
  ['About these terms','These terms cover your use of arcvel.tech, run by arcvel AI Solutions (“arcvel”, “we”). By using the site you agree to them. If you don’t agree, please don’t use the site.'],
  ['Information on this site','The site describes our services and past work in general terms. It is not an offer or a quote. Budget ranges are indicative, and case studies describe real client work with client names withheld. We keep the content accurate and current, but it can change without notice.'],
  ['Client engagements','Any work we do for you is governed by a separate written agreement covering scope, deliverables, fees, intellectual property, confidentiality, and support. If that agreement and these terms differ, the agreement applies.'],
  ['What you send us','When you send a brief or an application, you confirm that the information is accurate and that you are allowed to share it. Please don’t send confidential material until we have signed a non-disclosure agreement. We handle what you send as described in our Privacy Policy.'],
  ['Intellectual property','The site’s text, design, and the arcvel name and logo belong to arcvel. You may share links to the site and quote short passages with attribution. Technology names and logos shown on the site belong to their owners and appear only to describe the tools we work with.'],
  ['Acceptable use','Don’t use the site to send spam or malicious code, to try to get around its security or bot checks, or to scrape it in a way that disrupts it for others.'],
  ['Links to other sites','The site links to third-party sites and services. We don’t control them and aren’t responsible for their content or their privacy practices.'],
  ['No warranty and limits of liability','The site is provided as it is, without warranties of any kind. To the extent the law allows, arcvel is not liable for any indirect or consequential loss arising from your use of the site or reliance on its content. Nothing here limits liability that cannot be limited by law.'],
  ['Governing law','These terms are governed by the laws of India, and the courts of India have jurisdiction over any dispute about them.'],
  ['Contact','Questions about these terms: business@arcvel.tech.'],
]
export default function Terms(){return <SiteShell><main><PageHero title="Terms of Service" copy="The ground rules for using this website. Client work is always covered by its own written agreement."/><section className="legal-content shell"><p className="legal-updated">Last updated October 14, 2026</p><div className="legal-sections">{sections.map(([heading,body],i)=><article className="legal-row" key={heading}><div className="legal-row-head"><span className="legal-num">{String(i+1).padStart(2,'0')}</span><h2>{heading}</h2></div><p>{body}</p></article>)}</div></section></main></SiteShell>}
