"use client";

import { TiltCard } from "@/components/motion/TiltCard";
import { TimelineContent } from "@/components/ui/timeline-animation";
import { Quote } from "lucide-react";
import type { Variants } from "motion/react";
import Image from "next/image";
import { useRef, useState } from "react";

function ClientAvatar({ src, name }: { src: string; name: string }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    const initials = name
      .split(" ")
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
    return (
      <div className="lg:w-16 lg:h-16 w-12 h-12 rounded-xl bg-black/10 border border-current/15 flex items-center justify-center font-bold text-sm shrink-0">
        {initials}
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={`${name} portrait`}
      width={200}
      height={200}
      onError={() => setFailed(true)}
      className="lg:w-16 lg:h-16 w-12 h-12 rounded-xl object-cover shrink-0 shadow-sm"
    />
  );
}

export function ClientFeedback() {
  const testimonialRef = useRef<HTMLDivElement>(null);

  const revealVariants: Variants = {
    visible: (i: number) => ({
      y: 0,
      scale: 1,
      opacity: 1,
      filter: "blur(0px)",
      transition: {
        delay: i * 0.14,
        duration: 0.65,
        ease: [0.22, 1, 0.36, 1],
      },
    }),
    hidden: {
      filter: "blur(10px)",
      y: 28,
      scale: 0.96,
      opacity: 0,
    },
  };

  return (
    <div className="w-full bg-white border-y border-[#e1e1e1]/75">
      <section
        className="relative h-full container text-black mx-auto rounded-lg py-12 sm:py-16 md:py-20 bg-white overflow-hidden"
        ref={testimonialRef}
      >
        <article className="max-w-screen-md mx-auto text-center space-y-3 px-4">
          <TimelineContent
            as="span"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#fde99b] px-3.5 py-1 text-xs font-semibold text-[#030302]"
            animationNum={0}
            customVariants={revealVariants}
            timelineRef={testimonialRef}
          >
            <Quote className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Client Perspectives</span>
          </TimelineContent>
          <TimelineContent
            as="h2"
            className="text-2xl sm:text-3xl xl:text-4xl font-medium tracking-tight text-[#030302]"
            animationNum={0}
            customVariants={revealVariants}
            timelineRef={testimonialRef}
          >
            Trusted by Families, Founders &amp; Serious Investors
          </TimelineContent>
          <TimelineContent
            as="p"
            className="mx-auto text-gray-500 text-sm sm:text-base md:text-lg"
            animationNum={1}
            customVariants={revealVariants}
            timelineRef={testimonialRef}
          >
            Hear how Three Arrows Legacy clients experience disciplined wealth guidance and seamless Nuvama Wealth execution
          </TimelineContent>
        </article>

        <div className="lg:grid lg:grid-cols-3 gap-3 flex flex-col w-full lg:py-12 pt-8 pb-8 lg:px-10 px-4 sm:px-6">
          {/* Column 1 */}
          <div className="md:grid md:grid-cols-2 lg:flex lg:flex-col lg:space-y-3 h-full lg:gap-0 gap-3 flex flex-col">
            <TimelineContent
              animationNum={0}
              customVariants={revealVariants}
              timelineRef={testimonialRef}
              className="lg:flex-[7] flex-[6] flex flex-col justify-between relative bg-primaryColor overflow-hidden rounded-2xl border border-gray-200 p-6 hover:-translate-y-1 transition-transform duration-300"
            >
              <TiltCard maxTilt={4} glare className="flex flex-col justify-between h-full">
                <div className="absolute bottom-0 left-0 right-0 top-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:50px_56px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)] pointer-events-none" />
                <article className="mt-auto relative z-10">
                  <p className="text-[#030302] leading-relaxed">
                    &ldquo;Three Arrows Legacy has transformed how our family approaches long-term
                    equity and SIP allocation. Their quarterly reviews and clear risk discipline give
                    us genuine peace of mind.&rdquo;
                  </p>
                  <div className="flex justify-between items-end pt-6 gap-3">
                    <div>
                      <h3 className="font-semibold lg:text-xl text-base text-[#030302]">
                        Rajeshwar Mehta
                      </h3>
                      <p className="text-sm text-[#41413f]">Founder, Enigma Precision</p>
                    </div>
                    <ClientAvatar
                      src="https://cdn.21st.dev/assets/mirror/68/68c583189c0e1ce21e113c290c7052e2293db7036c14e54a632fb15290d9b8c4.jpg"
                      name="Rajeshwar Mehta"
                    />
                  </div>
                </article>
              </TiltCard>
            </TimelineContent>

            <TimelineContent
              animationNum={1}
              customVariants={revealVariants}
              timelineRef={testimonialRef}
              className="lg:flex-[3] flex-[4] lg:h-fit lg:shrink-0 flex flex-col justify-between relative bg-blue-600 text-white overflow-hidden rounded-2xl border border-gray-200 p-6 hover:-translate-y-1 transition-transform duration-300"
            >
              <TiltCard dark maxTilt={4} glare className="flex flex-col justify-between h-full">
                <article className="mt-auto relative z-10">
                  <p className="leading-relaxed">
                    &ldquo;Onboarding our corporate treasury and Demat mandate was seamless—their
                    advisory depth truly stands out.&rdquo;
                  </p>
                  <div className="flex justify-between items-end pt-5 gap-3">
                    <div>
                      <h3 className="font-semibold text-xl text-white">Rika Shinoda</h3>
                      <p className="text-sm text-white/85">Managing Director, Kintsugi Labs</p>
                    </div>
                    <ClientAvatar
                      src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop"
                      name="Rika Shinoda"
                    />
                  </div>
                </article>
              </TiltCard>
            </TimelineContent>
          </div>

          {/* Column 2 */}
          <div className="lg:h-full md:grid md:grid-cols-3 lg:flex lg:flex-col h-fit lg:space-y-3 lg:gap-0 gap-3 flex flex-col">
            <TimelineContent
              animationNum={2}
              customVariants={revealVariants}
              timelineRef={testimonialRef}
              className="flex flex-col justify-between relative bg-[#111111] text-white overflow-hidden rounded-2xl border border-gray-200 p-6 hover:-translate-y-1 transition-transform duration-300"
            >
              <TiltCard dark maxTilt={5} glare className="flex flex-col justify-between h-full">
                <article className="mt-auto relative z-10">
                  <p className="2xl:text-base text-sm leading-relaxed text-white/90">
                    &ldquo;Their team pairs Nuvama Wealth&apos;s institutional execution with real
                    human responsiveness on every IPO and bond allocation.&rdquo;
                  </p>
                  <div className="flex justify-between items-end pt-5 gap-3">
                    <div>
                      <h3 className="font-semibold lg:text-xl text-lg text-white">Vikramaditya Rao</h3>
                      <p className="lg:text-base text-sm text-white/75">CEO, OdeaoLabs India</p>
                    </div>
                    <ClientAvatar
                      src="https://cdn.21st.dev/assets/mirror/d7/d7ef0bb3c8517d3cb8bd73c054a87fcfbe86f836cff141a280a6431faa73847a.jpg"
                      name="Vikramaditya Rao"
                    />
                  </div>
                </article>
              </TiltCard>
            </TimelineContent>

            <TimelineContent
              animationNum={3}
              customVariants={revealVariants}
              timelineRef={testimonialRef}
              className="flex flex-col justify-between relative bg-[#111111] text-white overflow-hidden rounded-2xl border border-gray-200 p-6 hover:-translate-y-1 transition-transform duration-300"
            >
              <TiltCard dark maxTilt={5} glare className="flex flex-col justify-between h-full">
                <article className="mt-auto relative z-10">
                  <p className="2xl:text-base text-sm leading-relaxed text-white/90">
                    &ldquo;Clear fee transparency and structured PMS due diligence—Three Arrows Legacy
                    exceeded our expectations from day one.&rdquo;
                  </p>
                  <div className="flex justify-between items-end pt-5 gap-3">
                    <div>
                      <h3 className="font-semibold lg:text-xl text-lg text-white">Arjun Kapoor</h3>
                      <p className="lg:text-base text-sm text-white/75">Director, Labsbo Ventures</p>
                    </div>
                    <ClientAvatar
                      src="https://cdn.21st.dev/assets/mirror/aa/aaff9c71c06802290840b09e412d9d7a92159d3182cb1fb0e88c216711d27e47.jpg"
                      name="Arjun Kapoor"
                    />
                  </div>
                </article>
              </TiltCard>
            </TimelineContent>

            <TimelineContent
              animationNum={4}
              customVariants={revealVariants}
              timelineRef={testimonialRef}
              className="flex flex-col justify-between relative bg-[#111111] text-white overflow-hidden rounded-2xl border border-gray-200 p-6 hover:-translate-y-1 transition-transform duration-300"
            >
              <TiltCard dark maxTilt={5} glare className="flex flex-col justify-between h-full">
                <article className="mt-auto relative z-10">
                  <p className="2xl:text-base text-sm leading-relaxed text-white/90">
                    &ldquo;Their investor servicing desk is exceptional—always available for KYC
                    updates, ASBA guidance, and portfolio rebalancing.&rdquo;
                  </p>
                  <div className="flex justify-between items-end pt-5 gap-3">
                    <div>
                      <h3 className="font-semibold lg:text-xl text-lg text-white">Steven Sunny</h3>
                      <p className="lg:text-base text-sm text-white/75">Co-Founder, Boxefi</p>
                    </div>
                    <ClientAvatar
                      src="https://cdn.21st.dev/assets/mirror/34/34e73337944b73c8b25343cb5ff45ac43bb85358b64dc8d54f88769191d55253.jpg"
                      name="Steven Sunny"
                    />
                  </div>
                </article>
              </TiltCard>
            </TimelineContent>
          </div>

          {/* Column 3 */}
          <div className="h-full md:grid md:grid-cols-2 lg:flex lg:flex-col lg:space-y-3 lg:gap-0 gap-3 flex flex-col">
            <TimelineContent
              animationNum={5}
              customVariants={revealVariants}
              timelineRef={testimonialRef}
              className="lg:flex-[3] flex-[4] flex flex-col justify-between relative bg-blue-600 text-white overflow-hidden rounded-2xl border border-gray-200 p-6 hover:-translate-y-1 transition-transform duration-300"
            >
              <TiltCard dark maxTilt={4} glare className="flex flex-col justify-between h-full">
                <article className="mt-auto relative z-10">
                  <p className="leading-relaxed">
                    &ldquo;Three Arrows Legacy has been a key partner in structuring our multi-asset
                    retirement and fixed-income ladder.&rdquo;
                  </p>
                  <div className="flex justify-between items-end pt-5 gap-3">
                    <div>
                      <h3 className="font-semibold text-xl text-white">Siddharth Nair</h3>
                      <p className="text-sm text-white/85">Partner, Horizon Infra</p>
                    </div>
                    <ClientAvatar
                      src="https://cdn.21st.dev/assets/mirror/5f/5fd63161d12eb2ed836aba11edd36efd6824e27b6a96151c1ee998a037b50f6d.jpg"
                      name="Siddharth Nair"
                    />
                  </div>
                </article>
              </TiltCard>
            </TimelineContent>

            <TimelineContent
              animationNum={6}
              customVariants={revealVariants}
              timelineRef={testimonialRef}
              className="lg:flex-[7] flex-[6] flex flex-col justify-between relative bg-primaryColor overflow-hidden rounded-2xl border border-gray-200 p-6 hover:-translate-y-1 transition-transform duration-300"
            >
              <TiltCard maxTilt={4} glare className="flex flex-col justify-between h-full">
                <div className="absolute bottom-0 left-0 right-0 top-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:50px_56px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)] pointer-events-none" />
                <article className="mt-auto relative z-10">
                  <p className="text-[#030302] leading-relaxed">
                    &ldquo;Three Arrows Legacy has been a true turning point for our wealth journey.
                    Their patient planning, combined with Nuvama Wealth&apos;s deep research and
                    governance, has made a lasting impact on our family&apos;s financial
                    confidence.&rdquo;
                  </p>
                  <div className="flex justify-between items-end pt-6 gap-3">
                    <div>
                      <h3 className="font-semibold text-xl text-[#030302]">Paul Brauch</h3>
                      <p className="text-sm text-[#41413f]">CTO, Spectrum Systems</p>
                    </div>
                    <ClientAvatar
                      src="https://cdn.21st.dev/assets/mirror/03/037ea54a1e1b16d4cb42b0ef3d87b27d6b39d3ced535afa3f97ef861753b6ea8.jpg"
                      name="Paul Brauch"
                    />
                  </div>
                </article>
              </TiltCard>
            </TimelineContent>
          </div>
        </div>

        <div className="absolute border-b-2 border-[#e6e6e6] bottom-4 h-12 z-[2] md:w-full w-[90%] md:left-0 left-[5%] pointer-events-none">
          <div className="container mx-auto w-full h-full relative before:absolute before:-left-2 before:-bottom-2 before:w-4 before:h-4 before:bg-white before:shadow-sm before:border before:border-gray-300 after:absolute after:-right-2 after:-bottom-2 after:w-4 after:h-4 after:bg-white after:shadow-sm after:border after:border-gray-300" />
        </div>
      </section>
    </div>
  );
}

export default ClientFeedback;
