import type { Metadata } from "next";
import { Clock, ExternalLink, Mail, MapPin, MessageSquare, Phone } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { ContactForm } from "@/components/ContactForm";
import { HeroEntrance } from "@/components/MotionPrimitives";
import { Reveal } from "@/components/Reveal";
import { CollageSwatch, TornPaperEdge } from "@/components/ScrapbookElements";
import { siteConfig } from "@/config/siteConfig";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Us",
  description:
    "Connect with Three Arrows Legacy (Nuvama Wealth – Franchise Partner) by phone, WhatsApp, email, office visit, or our advisory enquiry form.",
  path: "/contact",
  keywords: ["Contact Three Arrows Legacy", "Demat Advisory Desk", "Wealth Advisor Consultation"],
});

export default function ContactPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Contact Us", path: "/contact" },
  ]);

  return (
    <div className="bg-[#fff3e7]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      {/* Top Contact Hub */}
      <section className="bg-craft-hero pt-28 md:pt-32 overflow-hidden">
        <div className="craft-shell pb-14 md:pb-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <HeroEntrance delay={0}>
              <span className="inline-block rounded-full bg-[#ffffff]/85 border border-[#e1e1e1] px-3.5 py-1 text-xs font-semibold text-[#030302]">
                Contact Three Arrows Legacy
              </span>
            </HeroEntrance>
            <HeroEntrance delay={0.08}>
              <h1 className="mt-4 craft-heading-lg text-[#030302]">Contact Us</h1>
            </HeroEntrance>
            <HeroEntrance delay={0.16}>
              <p className="mt-4 text-[17px] leading-relaxed text-[#41413f]">
                Reach our wealth &amp; investment desk for Demat account onboarding, equity &amp; IPO
                support, mutual fund reviews, or HNI mandates.
              </p>
            </HeroEntrance>

            {/* Business Hours */}
            <HeroEntrance delay={0.24}>
              <div className="mt-8 rounded-[20px] border border-[#e1e1e1] bg-[#ffffff] p-6 shadow-[var(--shadow-md-2)]">
              <div className="flex items-center gap-2 text-[#030302]">
                <Clock className="w-4 h-4 text-[#0087ff]" aria-hidden="true" />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  Business Hours
                </span>
              </div>
              <dl className="mt-4 space-y-2.5 text-sm">
                {siteConfig.contact.businessHours.map((row) => (
                  <div
                    key={row.days}
                    className="flex flex-col sm:flex-row sm:justify-between gap-1"
                  >
                    <dt className="font-semibold text-[#030302]">{row.days}</dt>
                    <dd className="text-[#41413f]">{row.hours}</dd>
                  </div>
                ))}
              </dl>
              </div>
            </HeroEntrance>
          </div>

          {/* 4 Contact Channels inside Floating White Card */}
          <HeroEntrance delay={0.2} className="lg:col-span-7 rounded-[24px] border border-[#e1e1e1] bg-[#ffffff] p-6 md:p-8 shadow-[var(--shadow-xl)] divide-y divide-[#efefef]">
            {/* Phone */}
            <div className="pb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-[12px] bg-[#9bd8a9]/45 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-[#030302]" aria-hidden="true" />
                </div>
                <div>
                  <span className="text-xs font-semibold text-[#41413f]">Telephone Desk</span>
                  <h2 className="mt-1 font-sans text-lg font-bold text-[#030302]">
                    {siteConfig.contact.phoneDisplay}
                  </h2>
                </div>
              </div>
              {siteConfig.contact.phoneConfigured ? (
                <a
                  href={siteConfig.contact.phoneHref}
                  className="inline-flex items-center justify-center rounded-full bg-[#030302] text-[#ffffff] px-5 py-2.5 text-xs font-semibold hover:bg-[#41413f] craft-transition"
                >
                  Call Now →
                </a>
              ) : (
                <a
                  href="#enquiry-form"
                  className="inline-flex items-center justify-center rounded-full bg-[#f7f7f7] border border-[#e1e1e1] px-4 py-2 text-xs font-semibold text-[#030302] hover:bg-[#efefef] craft-transition"
                >
                  Request Callback →
                </a>
              )}
            </div>

            {/* WhatsApp */}
            <div className="py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-[12px] bg-[#fde99b]/65 flex items-center justify-center shrink-0">
                  <MessageSquare className="w-5 h-5 text-[#030302]" aria-hidden="true" />
                </div>
                <div>
                  <span className="text-xs font-semibold text-[#41413f]">WhatsApp Advisory</span>
                  <h2 className="mt-1 font-sans text-lg font-bold text-[#030302]">
                    {siteConfig.contact.whatsappDisplay}
                  </h2>
                </div>
              </div>
              {siteConfig.contact.whatsappConfigured ? (
                <a
                  href={siteConfig.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#030302] text-[#ffffff] px-5 py-2.5 text-xs font-semibold hover:bg-[#41413f] craft-transition"
                >
                  <span>Chat on WhatsApp</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              ) : (
                <a
                  href="#enquiry-form"
                  className="inline-flex items-center justify-center rounded-full bg-[#f7f7f7] border border-[#e1e1e1] px-4 py-2 text-xs font-semibold text-[#030302] hover:bg-[#efefef] craft-transition"
                >
                  Message Desk →
                </a>
              )}
            </div>

            {/* Email */}
            <div className="py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-[12px] bg-[#b8caf5]/55 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-[#030302]" aria-hidden="true" />
                </div>
                <div>
                  <span className="text-xs font-semibold text-[#41413f]">Business Email</span>
                  <h2 className="mt-1 font-sans text-lg font-bold text-[#030302] break-all">
                    {siteConfig.contact.emailDisplay}
                  </h2>
                </div>
              </div>
              {siteConfig.contact.emailConfigured ? (
                <a
                  href={siteConfig.contact.emailHref}
                  className="inline-flex items-center justify-center rounded-full bg-[#030302] text-[#ffffff] px-5 py-2.5 text-xs font-semibold hover:bg-[#41413f] craft-transition"
                >
                  Send Email →
                </a>
              ) : (
                <a
                  href="#enquiry-form"
                  className="inline-flex items-center justify-center rounded-full bg-[#f7f7f7] border border-[#e1e1e1] px-4 py-2 text-xs font-semibold text-[#030302] hover:bg-[#efefef] craft-transition"
                >
                  Enquire Online →
                </a>
              )}
            </div>

            {/* Office Address */}
            <div className="pt-6 flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-[12px] bg-[#9ed4ef]/55 flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-[#030302]" aria-hidden="true" />
              </div>
              <div>
                <span className="text-xs font-semibold text-[#41413f]">Office Address</span>
                <h2 className="mt-1 font-sans text-base font-bold text-[#030302]">
                  {siteConfig.contact.officeAddress}
                </h2>
              </div>
            </div>
          </HeroEntrance>
        </div>
        <TornPaperEdge fill="#fff3e7" />
      </section>

      {/* Enquiry Form Split Section */}
      <section id="enquiry-form" className="py-16 md:py-24 scroll-mt-24">
        <div className="craft-shell grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <Reveal direction="right" className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div>
              <span className="inline-block rounded-full bg-[#fde99b] px-3.5 py-1 text-xs font-semibold text-[#030302]">
                Advisory Enquiry Form
              </span>
              <h2 className="mt-3 craft-heading text-[#030302]">
                Let&apos;s talk about your goals.
              </h2>
              <p className="mt-4 text-base leading-7 text-[#41413f]">
                Complete the enquiry form and a Three Arrow Legacy relationship advisor will reach
                out to schedule a focused discovery call.
              </p>
            </div>

            <div className="rounded-[20px] bg-[#030302] text-[#ffffff] p-6 shadow-[var(--shadow-xl)] space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#9bd8a9]">
                Three Arrow Legacy Commitment
              </p>
              <p className="font-serif-display italic text-lg leading-relaxed text-[#ffffff]/90">
                &ldquo;{siteConfig.brand.heroSupportingText}&rdquo;
              </p>
              <p className="text-xs text-[#bebbba] pt-3 border-t border-[#ffffff]/15">
                {siteConfig.brand.partnerAssociation}
              </p>
            </div>

            <div className="rounded-[20px] border border-[#e1e1e1] bg-[#ffffff] p-6 shadow-[var(--shadow-md-2)] space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#41413f]">
                What Happens Next
              </p>
              <ul className="space-y-2 text-sm text-[#41413f]">
                <li>1. Your enquiry is logged securely with a unique reference ID.</li>
                <li>2. A relationship advisor responds within 1 business day during market hours.</li>
                <li>3. Zero unsolicited spam—discussions stay strictly aligned to your stated goals.</li>
              </ul>
              <div className="pt-2 flex flex-wrap gap-4 text-xs font-semibold text-[#0087ff]">
                <Link href="/open-account" className="hover:underline">
                  Account Opening Checklist →
                </Link>
                <Link href="/faqs" className="hover:underline">
                  Browse Investor FAQs →
                </Link>
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={100} className="lg:col-span-7 relative">
            <CollageSwatch
              color="mint"
              className="hidden sm:block absolute -inset-2.5 rotate-1 opacity-75"
            />
            <div className="relative rounded-[24px] border border-[#e1e1e1] bg-[#ffffff] p-7 md:p-9 shadow-[var(--shadow-xl)]">
              <Suspense fallback={<div className="text-sm text-[#41413f]">Loading form...</div>}>
                <ContactForm />
              </Suspense>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Google Maps Section */}
      <section className="py-10 md:py-16">
        <Reveal className="craft-shell">
          <div className="rounded-[24px] border border-[#e1e1e1] bg-[#ffffff] p-6 md:p-8 shadow-[var(--shadow-xl)]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
              <div>
                <span className="inline-block rounded-full bg-[#b8caf5]/60 px-3 py-1 text-xs font-semibold text-[#030302]">
                  Office Location
                </span>
                <h2 className="mt-2 craft-heading-sm text-[#030302]">Visit Us</h2>
              </div>
              {siteConfig.contact.googleMapsLinkUrl && (
                <a
                  href={siteConfig.contact.googleMapsLinkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0087ff] hover:underline"
                >
                  Open in Google Maps <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>

            {siteConfig.contact.googleMapsEmbedUrl ? (
              <div className="rounded-[16px] border border-[#e1e1e1] bg-[#f7f7f7] h-[380px] overflow-hidden">
                <iframe
                  title="Three Arrow Legacy Office Map"
                  src={siteConfig.contact.googleMapsEmbedUrl}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            ) : (
              <div className="rounded-[16px] border border-[#e1e1e1] bg-[#f7f7f7] p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#41413f]">
                    In-Person Consultations
                  </p>
                  <p className="mt-1.5 text-sm text-[#41413f]">
                    {siteConfig.contact.officeAddress}
                  </p>
                </div>
                <a
                  href="#enquiry-form"
                  className="rounded-full border border-[#e1e1e1] bg-[#ffffff] px-4 py-2 text-xs font-semibold text-[#030302] hover:bg-[#fde99b] craft-transition shrink-0"
                >
                  Schedule Office Visit →
                </a>
              </div>
            )}
          </div>
        </Reveal>
      </section>
    </div>
  );
}
