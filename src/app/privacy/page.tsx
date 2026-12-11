import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui";
export const metadata:Metadata={title:"Privacy Policy",description:"ROAYN corporate website privacy policy.",alternates:{canonical:"/privacy/"}};
const sections=[
  ["Scope","This policy describes the corporate website at roayn.com. Product-specific privacy notices will be linked from published product pages when applicable."],
  ["Data collected by this website","This static website does not provide accounts, a database, or a server-side contact form. Standard hosting infrastructure may process technical request data such as IP address, browser information, and request time for security and delivery."],
  ["Contact inquiries","The contact form prepares an email in the visitor’s own mail application. Information sent by email is processed to respond to the inquiry and maintain appropriate business records."],
  ["Cookies and analytics","No optional analytics or advertising cookies are intentionally configured on this website. If analytics are added later, this notice and any required consent controls will be updated before activation."],
  ["Third-party services","Links may lead to software marketplaces or other external services. Their privacy practices are governed by their own notices. No platform approval or partnership is implied."],
  ["Data retention","Email inquiries are retained only as long as reasonably necessary for support, security, legal, or business-record purposes."],
  ["Your choices and rights","Depending on location, users may have rights relating to personal information. Requests can be prepared through the contact page. Identity verification may be required before action."],
  ["Children’s privacy","The corporate website is not designed to knowingly collect personal information from children. Product-specific notices should address age-related requirements where relevant."],
  ["Contact and updates","For privacy questions, contact ROAYN LLC at contact@roayn.com or +1 505 586 6683. This policy may be updated when website features, products, or legal requirements change."],
] as const;
export default function PrivacyPage(){return <main><PageHero eyebrow="Legal" title="Privacy Policy" copy="How ROAYN LLC handles information associated with the corporate website and company inquiries."/><article className="section legal-page"><div className="shell narrow-shell"><div className="legal-meta"><span>Effective: December 11, 2026</span><span>Last updated: December 11, 2026</span></div>{sections.map(([title,text])=><section key={title}><h2>{title}</h2><p>{text}</p></section>)}<div className="legal-callout"><strong>ROAYN LLC</strong><p>1209 Mountain Road Pl NE, Albuquerque, NM 87110-7825, United States · +1 505 586 6683</p></div><p>For general inquiries, visit the <Link href="/contact/">contact page</Link>.</p></div></article></main>}
