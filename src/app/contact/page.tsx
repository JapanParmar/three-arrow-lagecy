import type { Metadata } from "next";
import { Clock, ExternalLink, Mail, MapPin, MessageSquare, Phone } from "lucide-react";
import { Suspense } from "react";
import { ContactForm } from "@/components/ContactForm";
import { siteConfig } from "@/config/siteConfig";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Connect with Three Arrow Legacy (Nuvama Wealth – Franchise Partner) by phone, WhatsApp, email, office visit, or our advisory enquiry form.",
};

export default function ContactPage() {
  return (
    <div className="bg-white">
      {/* Top Contact Hub (Blueprint /contact layout) */}
      <section className="border-b border-[#D6DCE5] py-14 md:py-20 bg-hairline-grid">
        <div className="tal-shell grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <span className="font-mono-micro text-[#174EA6]">CONTACT THREE ARROW LEGACY</span>
            <h1 className="mt-3 text-4xl sm:text-5xl font-semibold text-[#0B1F3A]">
              Contact Us
            </h1>
            <p className="mt-4 text-base leading-7 text-[#525B6C]">
              Reach our wealth &amp; investment desk for Demat account onboarding, equity &amp; IPO
              support, mutual fund reviews, or HNI mandates.
            </p>

            {/* Business Hours */}
            <div className="mt-8 border border-[#D6DCE5] bg-[#F5F7FA] p-5">
              <div className="flex items-center gap-2 text-[#174EA6]">
                <Clock className="w-4 h-4" aria-hidden="true" />
                <span className="font-mono-micro">BUSINESS HOURS</span>
              </div>
              <dl className="mt-4 space-y-2.5 text-sm">
                {siteConfig.contact.businessHours.map((row) => (
                  <div key={row.days} className="flex flex-col sm:flex-row sm:justify-between gap-1">
                    <dt className="font-medium text-[#0B1F3A]">{row.days}</dt>
                    <dd className="text-[#525B6C]">{row.hours}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* 4 Bordered Contact Channels (Blueprint ContactRouteCard pattern) */}
          <div className="lg:col-span-7 border-t border-[#0B1F3A] divide-y divide-[#D6DCE5]">
            {/* Phone */}
            <div className="py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-[#174EA6] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <span className="font-mono-micro text-[#525B6C]">TELEPHONE DESK</span>
                  <h2 className="mt-1 text-xl font-semibold text-[#0B1F3A]">
                    {siteConfig.contact.phoneDisplay}
                  </h2>
                </div>
              </div>
              {siteConfig.contact.phoneConfigured ? (
                <a
                  href={siteConfig.contact.phoneHref}
                  className="inline-flex items-center justify-center border border-[#0B1F3A] px-4 py-2 font-mono-micro text-[#0B1F3A] hover:bg-[#0B1F3A] hover:text-white tal-transition-micro"
                >
                  Call Now →
                </a>
              ) : (
                <span className="font-mono-micro text-[#7A8496]">SET NEXT_PUBLIC_BUSINESS_PHONE</span>
              )}
            </div>

            {/* WhatsApp */}
            <div className="py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <MessageSquare
                  className="w-5 h-5 text-[#174EA6] shrink-0 mt-1"
                  aria-hidden="true"
                />
                <div>
                  <span className="font-mono-micro text-[#525B6C]">WHATSAPP ADVISORY</span>
                  <h2 className="mt-1 text-xl font-semibold text-[#0B1F3A]">
                    {siteConfig.contact.whatsappDisplay}
                  </h2>
                </div>
              </div>
              {siteConfig.contact.whatsappConfigured ? (
                <a
                  href={siteConfig.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 bg-[#0B1F3A] text-white px-4 py-2 font-mono-micro hover:bg-[#174EA6] tal-transition-micro"
                >
                  <span>Chat on WhatsApp</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              ) : (
                <span className="font-mono-micro text-[#7A8496]">SET NEXT_PUBLIC_WHATSAPP_NUMBER</span>
              )}
            </div>

            {/* Email */}
            <div className="py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <Mail className="w-5 h-5 text-[#174EA6] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <span className="font-mono-micro text-[#525B6C]">BUSINESS EMAIL</span>
                  <h2 className="mt-1 text-xl font-semibold text-[#0B1F3A] break-all">
                    {siteConfig.contact.emailDisplay}
                  </h2>
                </div>
              </div>
              {siteConfig.contact.emailConfigured ? (
                <a
                  href={siteConfig.contact.emailHref}
                  className="inline-flex items-center justify-center border border-[#0B1F3A] px-4 py-2 font-mono-micro text-[#0B1F3A] hover:bg-[#0B1F3A] hover:text-white tal-transition-micro"
                >
                  Send Email →
                </a>
              ) : (
                <span className="font-mono-micro text-[#7A8496]">SET NEXT_PUBLIC_BUSINESS_EMAIL</span>
              )}
            </div>

            {/* Office Address */}
            <div className="py-6 flex items-start gap-3.5 border-b border-[#D6DCE5]">
              <MapPin className="w-5 h-5 text-[#174EA6] shrink-0 mt-1" aria-hidden="true" />
              <div>
                <span className="font-mono-micro text-[#525B6C]">OFFICE ADDRESS</span>
                <h2 className="mt-1 text-lg font-semibold text-[#0B1F3A]">
                  {siteConfig.contact.officeAddress}
                </h2>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dark 55/45 Split Enquiry Form (Blueprint /contact/sales Dark Form Shell) */}
      <section className="bg-[#0B1F3A] text-white py-16 md:py-20 border-b border-[#213757]">
        <div className="tal-shell grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <span className="font-mono-micro text-[#C9A34A]">ADVISORY ENQUIRY FORM</span>
              <h2 className="mt-3 text-3xl sm:text-5xl font-semibold text-white">
                Let&apos;s talk about your goals.
              </h2>
              <p className="mt-4 text-base leading-7 text-white/80">
                Complete the enquiry form and a Three Arrow Legacy relationship advisor will reach
                out to schedule a focused discovery call.
              </p>
            </div>

            <div className="mt-10 border border-[#213757] bg-[#071528] p-6 space-y-3">
              <p className="font-mono-micro text-[#C9A34A]">THREE ARROW LEGACY COMMITMENT</p>
              <p className="text-sm leading-6 text-white/80">
                &ldquo;{siteConfig.brand.heroSupportingText}&rdquo;
              </p>
              <p className="font-mono-micro text-white/60 pt-2 border-t border-[#213757]">
                {siteConfig.brand.partnerAssociation}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 border border-[#213757] bg-[#071528]/70 p-6 md:p-8">
            <Suspense fallback={<div className="text-sm text-white/70">Loading form...</div>}>
              <ContactForm />
            </Suspense>
          </div>
        </div>
      </section>

      {/* Google Maps Section */}
      <section className="py-14 bg-[#F5F7FA]">
        <div className="tal-shell">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
            <div>
              <span className="font-mono-micro text-[#174EA6]">OFFICE LOCATION</span>
              <h2 className="mt-1 text-2xl font-semibold text-[#0B1F3A]">Visit Us</h2>
            </div>
            {siteConfig.contact.googleMapsLinkUrl && (
              <a
                href={siteConfig.contact.googleMapsLinkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono-micro text-[#0B1F3A] hover:text-[#174EA6]"
              >
                Open in Google Maps <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>

          {siteConfig.contact.googleMapsEmbedUrl ? (
            <div className="border border-[#D6DCE5] bg-white h-[380px] overflow-hidden">
              <iframe
                title="Three Arrow Legacy Office Map"
                src={siteConfig.contact.googleMapsEmbedUrl}
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          ) : (
            <div className="border border-[#D6DCE5] bg-white p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <p className="font-mono-micro text-[#525B6C]">GOOGLE MAPS EMBED PLACEHOLDER</p>
                <p className="mt-1 text-sm text-[#525B6C]">
                  Set <code className="bg-[#F5F7FA] px-1.5 py-0.5 text-xs">NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL</code>{" "}
                  and <code className="bg-[#F5F7FA] px-1.5 py-0.5 text-xs">NEXT_PUBLIC_OFFICE_ADDRESS</code>{" "}
                  to render your verified office location map here.
                </p>
              </div>
              <span className="border border-[#D6DCE5] bg-[#F5F7FA] px-3 py-1.5 font-mono-micro text-[#0B1F3A]">
                MAP PENDING CONFIG
              </span>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
