"use client";

import { TimelineContent } from "@/components/ui/timeline-animation";
import {
  defaultTestimonials,
  type TestimonialCardTheme,
  type TestimonialItem,
} from "@/data/testimonials";
import { Quote } from "lucide-react";
import type { Variants } from "motion/react";
import Image from "next/image";
import { useRef, useState } from "react";

function ClientAvatar({ src, name }: { src: string | null; name: string }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    const initials = name
      .split(" ")
      .filter(Boolean)
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
    return (
      <div className="lg:w-16 lg:h-16 w-12 h-12 rounded-xl bg-black/10 border border-current/15 flex items-center justify-center font-bold text-sm shrink-0">
        {initials || "TL"}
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

const themeClasses: Record<
  TestimonialCardTheme,
  { card: string; quote: string; name: string; role: string; showGrid?: boolean }
> = {
  mint: {
    card: "bg-primaryColor text-[#030302]",
    quote: "text-[#030302]",
    name: "text-[#030302]",
    role: "text-[#41413f]",
    showGrid: true,
  },
  blue: {
    card: "bg-blue-600 text-white",
    quote: "text-white",
    name: "text-white",
    role: "text-white/85",
  },
  dark: {
    card: "bg-[#111111] text-white",
    quote: "text-white/90",
    name: "text-white",
    role: "text-white/75",
  },
};

function distributeColumns(items: TestimonialItem[]): [TestimonialItem[], TestimonialItem[], TestimonialItem[]] {
  // Preserve original 2-3-2 bento rhythm when there are 7 items; otherwise balance evenly across 3 columns.
  if (items.length === 7) {
    return [items.slice(0, 2), items.slice(2, 5), items.slice(5, 7)];
  }
  const cols: [TestimonialItem[], TestimonialItem[], TestimonialItem[]] = [[], [], []];
  items.forEach((item, idx) => {
    cols[idx % 3].push(item);
  });
  return cols;
}

export function ClientFeedback({ items }: { items?: TestimonialItem[] }) {
  const testimonialRef = useRef<HTMLDivElement>(null);
  const list = items !== undefined ? items : defaultTestimonials;

  if (list.length === 0) {
    return null;
  }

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

  const [col1, col2, col3] = distributeColumns(list);
  let animIdx = 0;

  const renderCard = (item: TestimonialItem, flexClass = "") => {
    const style = themeClasses[item.cardTheme] || themeClasses.dark;
    const currentAnim = animIdx++;
    return (
      <TimelineContent
        key={item.id}
        animationNum={currentAnim}
        customVariants={revealVariants}
        timelineRef={testimonialRef}
        className={`${flexClass} flex flex-col justify-between relative ${style.card} overflow-hidden rounded-2xl border border-gray-200 p-6 hover:-translate-y-1 transition-transform duration-300`}
      >
        {style.showGrid && (
          <div className="absolute bottom-0 left-0 right-0 top-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:50px_56px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)] pointer-events-none" />
        )}
        <article className="mt-auto relative z-10">
          <p className={`leading-relaxed ${style.quote}`}>&ldquo;{item.quote}&rdquo;</p>
          <div className="flex justify-between items-end pt-6 gap-3">
            <div>
              <h3 className={`font-semibold lg:text-xl text-base ${style.name}`}>
                {item.customerName}
              </h3>
              <p className={`text-sm ${style.role}`}>{item.designation}</p>
            </div>
            <ClientAvatar src={item.avatarUrl} name={item.customerName} />
          </div>
        </article>
      </TimelineContent>
    );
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
          <div className="md:grid md:grid-cols-2 lg:flex lg:flex-col lg:space-y-3 h-full lg:gap-0 gap-3 flex flex-col">
            {col1.map((item, i) =>
              renderCard(
                item,
                col1.length === 2 ? (i === 0 ? "lg:flex-[7] flex-[6]" : "lg:flex-[3] flex-[4] lg:h-fit lg:shrink-0") : ""
              )
            )}
          </div>

          <div className="lg:h-full md:grid md:grid-cols-3 lg:flex lg:flex-col h-fit lg:space-y-3 lg:gap-0 gap-3 flex flex-col">
            {col2.map((item) => renderCard(item))}
          </div>

          <div className="h-full md:grid md:grid-cols-2 lg:flex lg:flex-col lg:space-y-3 lg:gap-0 gap-3 flex flex-col">
            {col3.map((item, i) =>
              renderCard(
                item,
                col3.length === 2 ? (i === 0 ? "lg:flex-[3] flex-[4]" : "lg:flex-[7] flex-[6]") : ""
              )
            )}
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
