import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui";
export const metadata:Metadata={title:"Terms of Use",description:"Terms governing use of the ROAYN corporate website.",alternates:{canonical:"/terms/"}};
const sections=[
  ["Website purpose","This website provides corporate information, a verified product portfolio, support resources, and links to official marketplace listings. Availability of a page does not mean a product has been released unless its status and official store link are shown."],
  ["Acceptable use","Visitors may use the website for lawful informational and support purposes. Attempts to disrupt, misuse, scrape abusively, or compromise the website or connected services are prohibited."],
  ["Intellectual property","ROAYN branding, original artwork, website design, copy, and published product assets are protected by applicable intellectual-property laws. Marketplace and platform names belong to their respective owners."],
  ["Third-party marketplaces","Downloads, purchases, refunds, and platform accounts are governed by the terms of the applicable marketplace. ROAYN does not imply endorsement, approval, or partnership with a platform merely by linking to it."],
  ["Product information","ROAYN aims to keep published product information accurate. Compatibility, availability, features, and marketplace terms can change. Verify time-sensitive information in the official listing before acting."],
  ["No warranties","The corporate website is provided on an “as available” basis to the extent permitted by law. Nothing in these terms waives rights that cannot lawfully be waived."],
  ["Changes to these terms","ROAYN LLC may update these terms when the website, products, services, or business operations change. The effective date shown on this page identifies the current version."],
] as const;
export default function TermsPage(){return <main><PageHero eyebrow="Legal" title="Terms of Use" copy="Terms governing access to and use of the ROAYN LLC corporate website."/><article className="section legal-page"><div className="shell narrow-shell"><div className="legal-meta"><span>Effective: December 11, 2026</span><span>Last updated: December 11, 2026</span></div>{sections.map(([title,text])=><section key={title}><h2>{title}</h2><p>{text}</p></section>)}<div className="legal-callout"><strong>ROAYN LLC</strong><p>1209 Mountain Road Pl NE, Albuquerque, NM 87110-7825, United States · +1 505 586 6683</p></div><p>See the <Link href="/privacy/">Privacy Policy</Link> or <Link href="/contact/">contact page</Link>.</p></div></article></main>}
