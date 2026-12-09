import Link from "next/link";

export default function NotFound() {
  return (
    <section className="py-24 bg-[#F5F7FA] border-b border-[#D6DCE5] bg-hairline-grid">
      <div className="tal-shell max-w-2xl text-center">
        <span className="font-mono-micro text-[#174EA6]">404 — PAGE NOT FOUND</span>
        <h1 className="mt-3 text-4xl sm:text-5xl font-semibold text-[#0B1F3A]">
          This page could not be located.
        </h1>
        <p className="mt-4 text-base text-[#525B6C]">
          Explore our homepage, investment services, IPO Centre, or reach an advisor directly.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="bg-[#0B1F3A] text-white px-6 py-3 text-sm font-medium hover:bg-[#174EA6] tal-transition-micro"
          >
            Return Home
          </Link>
          <Link
            href="/services"
            className="border border-[#0B1F3A] bg-white text-[#0B1F3A] px-6 py-3 text-sm font-medium hover:bg-[#F5F7FA] tal-transition-micro"
          >
            Explore Services
          </Link>
        </div>
      </div>
    </section>
  );
}
