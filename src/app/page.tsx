import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AppWindow, ArrowRight, Boxes, Brush, Check, CircleGauge, Cpu, Layers3, Palette, ShieldCheck, Sparkles, Watch } from "lucide-react";
import { ContactCta, Eyebrow, SectionHeading } from "@/components/ui";
import companyBanner from "./roayn-llc-banner.jpg";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const websiteData = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "ROAYN LLC",
  alternateName: "ROAYN",
  url: "https://roayn.com/",
};

const categories = [
  { title: "Mobile Applications", text: "Purposeful Android experiences designed around clarity, utility, and thoughtful interaction.", href: "/categories/apps/", icon: AppWindow },
  { title: "Software & Utilities", text: "Focused tools that make everyday digital tasks simpler and more dependable.", href: "/products/?category=Software+Utilities", icon: Boxes },
  { title: "Themes & Personalization", text: "Original visual systems for devices, built with a consistent creative language.", href: "/categories/themes/", icon: Palette },
  { title: "Wearable Experiences", text: "Watch-face concepts that balance glanceable information with expressive design.", href: "/categories/watch-faces/", icon: Watch },
] as const;

const principles = [
  ["01", "Useful by design", "We begin with the experience a product should improve, then remove everything that does not serve it."],
  ["02", "Crafted for context", "Mobile, wearable, and personalization products each demand a distinct interaction and visual system."],
  ["03", "Built to evolve", "Structured content and maintainable technology keep the portfolio ready for long-term expansion."],
] as const;

export default function Home() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteData) }} />
      <section className="home-hero">
        <div className="hero-grid" aria-hidden="true" />
        <div className="orb hero-orb-a" aria-hidden="true" />
        <div className="orb hero-orb-b" aria-hidden="true" />
        <div className="shell home-hero-layout">
          <div className="hero-copy">
            <Eyebrow>Product-focused technology</Eyebrow>
            <h1>ROAYN LLC builds <span>digital experiences.</span></h1>
            <p>We develop Android apps, software utilities, Galaxy Themes, watch faces, and original digital assets.</p>
            <div className="button-row hero-actions">
              <Link className="button button-primary" href="/products/">Explore our products <ArrowRight size={17} /></Link>
              <Link className="button button-secondary" href="/about/">Discover ROAYN</Link>
            </div>
            <div className="hero-proof" aria-label="ROAYN focus areas">
              <span><Check aria-hidden="true" /> Original products</span>
              <span><Check aria-hidden="true" /> Human-centered design</span>
              <span><Check aria-hidden="true" /> Global outlook</span>
            </div>
          </div>
          <Image
            className="hero-art"
            src={companyBanner}
            alt="ROAYN LLC — Mobile and TV apps, digital products"
            loading="eager"
            fetchPriority="high"
          />
        </div>
        <div className="shell hero-footnote"><span>Creating Digital Experiences That Inspire.</span><span>Scroll to explore <span aria-hidden="true">↓</span></span></div>
      </section>

      <section className="section">
        <div className="shell">
          <SectionHeading eyebrow="What we create" title="One vision. Multiple digital expressions." copy="A growing ecosystem of useful software and original digital products, united by a clear standard of craft." />
          <div className="category-grid">
            {categories.map(({ title, text, href, icon: Icon }, index) => (
              <Link className="category-card" href={href} key={title}>
                <span className="card-index">0{index + 1}</span>
                <span className="category-icon"><Icon aria-hidden="true" /></span>
                <h3>{title}</h3><p>{text}</p><span className="card-link">Explore category <ArrowRight size={16} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-muted featured-section">
        <div className="shell">
          <div className="featured-heading"><SectionHeading eyebrow="Product portfolio" title="Original products, clearly presented." copy="ROAYN LLC develops mobile applications, Galaxy Themes, watch faces, wallpapers, digital assets, and practical software utilities." /><Link className="text-link" href="/products/">Open portfolio <ArrowRight size={16} /></Link></div>
          <div className="featured-empty">
            <div className="featured-visual" aria-hidden="true"><div /><div /><div /><Sparkles /></div>
            <div><span className="status-pill">Active product company</span><h3>Technology and creativity, built together.</h3><p>Every ROAYN product is developed around useful interaction, original creative direction, dependable delivery, and clear support.</p><Link className="button button-secondary" href="/products/">Explore the catalog</Link></div>
          </div>
        </div>
      </section>

      <section className="section about-band">
        <div className="shell split-layout wide-gap">
          <div className="sticky-copy"><Eyebrow>About ROAYN</Eyebrow><h2>Innovation is at our core.</h2><p>ROAYN LLC is a product-focused technology company bringing software development and creative design into one coherent portfolio.</p><Link className="text-link" href="/about/">Our mission and vision <ArrowRight size={16} /></Link></div>
          <div className="principle-list">
            {principles.map(([number, title, text]) => <article key={number}><span>{number}</span><div><h3>{title}</h3><p>{text}</p></div></article>)}
          </div>
        </div>
      </section>

      <section className="section technology-band">
        <div className="shell technology-layout">
          <div className="technology-art" aria-hidden="true">
            <div className="tech-axis axis-a" /><div className="tech-axis axis-b" /><div className="tech-node node-a"><Cpu /></div><div className="tech-node node-b"><Layers3 /></div><div className="tech-node node-c"><CircleGauge /></div><div className="tech-node node-d"><ShieldCheck /></div><div className="tech-center"><Sparkles /><span>ROAYN</span></div>
          </div>
          <div><Eyebrow>Technology & creativity</Eyebrow><h2>Technology meets imagination.</h2><p>We combine mobile-first thinking, performance awareness, and expressive visual design to create experiences that feel both useful and distinctive.</p><div className="capability-pills"><span>Mobile-first</span><span>User-centered</span><span>Performance-aware</span><span>Accessible</span></div><Link className="button button-secondary" href="/technology/">Explore our approach <ArrowRight size={17} /></Link></div>
        </div>
      </section>

      <section className="section ecosystem-section">
        <div className="shell">
          <SectionHeading eyebrow="Product ecosystem" title="Designed for the screens people use every day." align="center" />
          <div className="ecosystem-track">
            <Link href="/categories/apps/"><AppWindow /><span>Apps</span></Link><span className="track-line" />
            <Link href="/categories/themes/"><Palette /><span>Themes</span></Link><span className="track-line" />
            <Link href="/categories/watch-faces/"><Watch /><span>Watch faces</span></Link><span className="track-line" />
            <Link href="/categories/digital-assets/"><Brush /><span>Digital assets</span></Link>
          </div>
        </div>
      </section>
      <ContactCta />
    </main>
  );
}
