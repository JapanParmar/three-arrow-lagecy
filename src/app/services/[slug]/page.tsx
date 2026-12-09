import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, CheckCircle2, ShieldAlert } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DematActionButton } from "@/components/DematActionButton";
import { ServiceIcon } from "@/components/ServiceIcon";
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
    <div className="bg-white">
      <section className="border-b border-[#D6DCE5] bg-[#F5F7FA] py-12 md:py-16 bg-hairline-grid">
        <div className="tal-shell">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 font-mono-micro text-[#525B6C] hover:text-[#0B1F3A]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Services</span>
          </Link>

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2.5 border border-[#D6DCE5] bg-white px-3 py-1.5">
                <ServiceIcon name={service.iconName} className="w-4 h-4 text-[#174EA6]" />
                <span className="font-mono-micro text-[#174EA6]">{service.category}</span>
              </div>
              <h1 className="mt-4 text-4xl sm:text-5xl font-semibold text-[#0B1F3A]">
                {service.title}
              </h1>
              <p className="mt-4 text-lg leading-7 text-[#252B36]">{service.overview}</p>
              <p className="mt-3 text-base leading-7 text-[#525B6C]">
                {service.detailedDescription}
              </p>
            </div>

            <div className="lg:col-span-4 border border-[#0B1F3A] bg-[#0B1F3A] text-white p-6 space-y-4">
              <span className="font-mono-micro text-[#C9A34A]">SUITABLE FOR</span>
              <p className="text-sm leading-6 text-white/85">{service.idealFor}</p>
              <div className="pt-2 space-y-2.5">
                <DematActionButton label="Open Demat Account" variant="gold" className="w-full" />
                <Link
                  href={`/contact?service=${encodeURIComponent(service.title)}`}
                  className="block w-full text-center border border-white py-3.5 text-sm font-medium text-white hover:bg-white hover:text-[#0B1F3A] tal-transition-micro"
                >
                  Contact Advisor for {service.shortTitle}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features & Benefits */}
      <section className="py-16 border-b border-[#D6DCE5]">
        <div className="tal-shell grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="border border-[#D6DCE5] p-8 bg-white">
            <span className="font-mono-micro text-[#174EA6]">CAPABILITY HIGHLIGHTS</span>
            <h2 className="mt-2 text-2xl font-semibold text-[#0B1F3A]">Key Features</h2>
            <ul className="mt-5 space-y-3">
              {service.keyFeatures.map((feat) => (
                <li key={feat} className="flex items-start gap-3 text-sm leading-6 text-[#252B36]">
                  <CheckCircle2 className="w-4 h-4 text-[#174EA6] shrink-0 mt-1" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-[#D6DCE5] p-8 bg-white">
            <span className="font-mono-micro text-[#C9A34A]">CLIENT OUTCOME</span>
            <h2 className="mt-2 text-2xl font-semibold text-[#0B1F3A]">Investor Benefits</h2>
            <ul className="mt-5 space-y-3">
              {service.benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3 text-sm leading-6 text-[#252B36]">
                  <CheckCircle2 className="w-4 h-4 text-[#C9A34A] shrink-0 mt-1" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="tal-shell mt-6">
          <div className="border border-[#D6DCE5] bg-[#F5F7FA] p-5 flex items-start gap-3">
            <ShieldAlert className="w-4 h-4 text-[#0B1F3A] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-xs leading-5 text-[#525B6C]">
              <strong className="text-[#0B1F3A]">Regulatory Note:</strong> {service.regulatoryNote}
            </p>
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="py-14 bg-[#F5F7FA]">
        <div className="tal-shell">
          <h2 className="text-2xl font-semibold text-[#0B1F3A] mb-6">
            Explore Other Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/services/${item.slug}`}
                className="border border-[#D6DCE5] bg-white p-6 hover:border-[#0B1F3A] tal-transition-micro flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono-micro text-[#174EA6]">{item.category}</span>
                  <h3 className="mt-2 text-lg font-semibold text-[#0B1F3A]">{item.title}</h3>
                  <p className="mt-2 text-sm text-[#525B6C]">{item.overview}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 font-mono-micro text-[#0B1F3A]">
                  Learn More <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
