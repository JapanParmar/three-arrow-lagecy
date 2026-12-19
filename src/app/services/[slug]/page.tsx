import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, CheckCircle2, ShieldAlert } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DematActionButton } from "@/components/DematActionButton";
import { HeroEntrance, StaggerGroup, StaggerItem } from "@/components/MotionPrimitives";
import { Reveal } from "@/components/Reveal";
import { TornPaperEdge } from "@/components/ScrapbookElements";
import { ServiceIcon } from "@/components/ServiceIcon";
import { ClipReveal } from "@/components/motion/ClipReveal";
import { HeroCanvasField } from "@/components/motion/HeroCanvasField";
import { SplitText } from "@/components/motion/SplitText";
import { TiltCard } from "@/components/motion/TiltCard";
import { financialServices, getServiceBySlug } from "@/data/services";

export function generateStaticParams() {
  return financialServices.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Service Not Found" };
  return {
    title: service.title,
    description: service.overview,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const related = financialServices
    .filter((s) => s.slug !== service.slug)
    .slice(0, 3);

  return (
    <div className="bg-[#fff3e7]">
      <section className="relative bg-craft-hero pt-28 md:pt-32 overflow-hidden">
        <HeroCanvasField variant="sky" />
        <div className="craft-shell pb-14 md:pb-20 relative z-10">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-full bg-[#ffffff]/85 border border-[#e1e1e1] px-4 py-1.5 text-xs font-semibold text-[#030302] hover:bg-[#ffffff] craft-transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Services</span>
          </Link>

          <div className="mt-7 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8">
              <HeroEntrance delay={0}>
                <div className="inline-flex items-center gap-2 rounded-full bg-[#fde99b] px-3.5 py-1.5">
                  <ServiceIcon name={service.iconName} className="w-4 h-4 text-[#030302]" />
                  <span className="text-xs font-semibold text-[#030302]">{service.category}</span>
                </div>
              </HeroEntrance>
              <SplitText
                as="h1"
                text={service.title}
                trigger="mount"
                delay={0.1}
                className="mt-4 craft-heading-lg text-[#030302]"
              />
              <HeroEntrance delay={0.18}>
                <p className="mt-4 text-[18px] leading-relaxed text-[#030302] font-medium">
                  {service.overview}
                </p>
                <p className="mt-3 text-base leading-7 text-[#41413f]">
                  {service.detailedDescription}
                </p>
              </HeroEntrance>
            </div>

            <HeroEntrance delay={0.24} className="lg:col-span-4">
              <TiltCard
                dark
                maxTilt={4}
                className="rounded-[24px] bg-[#030302] text-[#ffffff] p-7 shadow-[var(--shadow-xl)] space-y-4"
              >
                <div className="relative z-10 space-y-4">
                  {service.image && (
                    <ClipReveal variant="curtain-up" trigger="mount" className="rounded-[16px]">
                      <div className="overflow-hidden rounded-[16px] border border-[#ffffff]/15 bg-[#fff3e7]">
                        <Image
                          src={service.image.src}
                          alt={service.image.alt}
                          width={640}
                          height={420}
                          className="w-full h-44 object-cover"
                        />
                      </div>
                    </ClipReveal>
                  )}
                  <span className="inline-block rounded-full bg-[#9bd8a9]/25 px-3 py-1 text-xs font-semibold text-[#9bd8a9]">
                    Suitable For
                  </span>
                  <p className="text-sm leading-6 text-[#ffffff]/85">{service.idealFor}</p>
                  <div className="pt-2 space-y-2.5">
                    <DematActionButton label="Open Demat Account" variant="soft" celebrate className="w-full" />
                    <Link
                      href={`/contact?service=${encodeURIComponent(service.title)}`}
                      className="block w-full text-center rounded-[14px] border border-[#ffffff]/25 py-3.5 px-4 text-sm font-medium text-[#ffffff] hover:bg-[#ffffff]/10 craft-transition"
                    >
                      Contact Advisor for {service.shortTitle}
                    </Link>
                  </div>
                </div>
              </TiltCard>
            </HeroEntrance>
          </div>
        </div>
        <TornPaperEdge fill="#fff3e7" />
      </section>

      {/* Features & Benefits */}
      <section className="py-16 md:py-24">
        <div className="craft-shell grid grid-cols-1 md:grid-cols-2 gap-6">
          <Reveal delayMs={40} className="rounded-[24px] border border-[#e1e1e1] p-8 bg-[#ffffff] shadow-[var(--shadow-xl)]">
            <span className="inline-block rounded-full bg-[#9bd8a9]/45 px-3 py-1 text-xs font-semibold text-[#030302]">
              Capability Highlights
            </span>
            <h2 className="mt-3 craft-heading-sm text-[#030302]">Key Features</h2>
            <ul className="mt-5 space-y-3">
              {service.keyFeatures.map((feat) => (
                <li key={feat} className="flex items-start gap-3 text-sm leading-6 text-[#41413f]">
                  <CheckCircle2 className="w-4 h-4 text-[#030302] shrink-0 mt-1" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delayMs={120} className="rounded-[24px] border border-[#e1e1e1] p-8 bg-[#ffffff] shadow-[var(--shadow-xl)]">
            <span className="inline-block rounded-full bg-[#fde99b]/65 px-3 py-1 text-xs font-semibold text-[#030302]">
              Client Outcome
            </span>
            <h2 className="mt-3 craft-heading-sm text-[#030302]">Investor Benefits</h2>
            <ul className="mt-5 space-y-3">
              {service.benefits.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-start gap-3 text-sm leading-6 text-[#41413f]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#ff4500] shrink-0 mt-1" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delayMs={150} className="craft-shell mt-6">
          <div className="rounded-[16px] border border-[#e1e1e1] bg-[#ffffff] p-5 shadow-[var(--shadow-sm)] flex items-start gap-3">
            <ShieldAlert className="w-4 h-4 text-[#ff4500] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-xs leading-5 text-[#41413f]">
              <strong className="text-[#030302]">Regulatory Note:</strong> {service.regulatoryNote}
            </p>
          </div>
        </Reveal>
      </section>

      {/* Related Services */}
      <section className="py-12 md:py-20">
        <div className="craft-shell">
          <Reveal>
            <h2 className="craft-heading-sm text-[#030302] mb-6">Explore Other Services</h2>
          </Reveal>
          <StaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {related.map((item) => (
              <StaggerItem key={item.slug} hoverLift>
                <Link
                  href={`/services/${item.slug}`}
                  className="h-full rounded-[20px] border border-[#e1e1e1] bg-[#ffffff] p-6 shadow-[var(--shadow-md-2)] hover:shadow-[var(--shadow-xl)] craft-transition flex flex-col justify-between"
                >
                  <div>
                    <span className="inline-block rounded-full bg-[#f7f7f7] border border-[#e1e1e1] px-3 py-0.5 text-[11px] font-semibold text-[#41413f]">
                      {item.category}
                    </span>
                    <h3 className="mt-3 text-lg font-bold text-[#030302]">{item.title}</h3>
                    <p className="mt-2 text-sm text-[#41413f] leading-relaxed">{item.overview}</p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[#0087ff]">
                    Learn More <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>
    </div>
  );
}
