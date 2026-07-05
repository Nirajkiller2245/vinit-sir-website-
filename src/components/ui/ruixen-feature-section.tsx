"use client"

import { cn } from "@/lib/utils"
import { CardContent } from "@/components/ui/card";
import { TbHeartPlus } from "react-icons/tb";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export const Highlight = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <span
      className={cn(
        "font-bold bg-[#0082e6]/10 text-[#0082e6] px-1 py-0.5 rounded-sm",
        className
      )}
    >
      {children}
    </span>
  );
};

const CARDS = [
  {
    id: 0,
    name: "Dr. Sarah Chen",
    designation: "Chief Medical Officer",
    content: (
      <p>
        <Highlight>Kyealta Architecture</Highlight> has completely transformed our clinical workflow. The automation tools are beautifully crafted and{" "}
        <Highlight>incredibly easy to integrate</Highlight> into any modern healthcare pipeline.
      </p>
    ),
  },
  {
    id: 1,
    name: "Alex Rodriguez",
    designation: "Managing Partner, Legal",
    content: (
      <p>
        The <Highlight>data infrastructure</Highlight> behind Kyealta is both elegant and consistent. From discovery to compliance, every detail is thoughtfully built with{" "}
        <Highlight>security and precision</Highlight> in mind.
      </p>
    ),
  },
  {
    id: 2,
    name: "David Kim",
    designation: "Product Manager",
    content: (
      <p>
        After adopting <Highlight>Kyealta's Tools</Highlight>, our team shipped internal features 40% faster. The rich integration library and{" "}
        <Highlight>clear analytics</Highlight> have made it an essential tool in our daily operations.
      </p>
    ),
  },
];

const integrations = [
  {
    name: "Epic Systems",
    desc: "Sync patient records in real-time securely",
    icon: "🏥",
  },
  {
    name: "Clio",
    desc: "Manage legal documents effortlessly with global scale",
    icon: "⚖️", 
  }
];

export default function RuixenSection() {
  return (
    <section className="w-full bg-[#FAF9F6] text-[#1a2219] py-18 px-0 border-t border-neutral-200/40" id="trusted">
      <div className="max-w-7xl mx-auto px-6 md:px-16 flex flex-col items-center text-center gap-8 mb-12">
        <div className="text-center max-w-2xl">
          <span className="text-[11px] font-black text-neutral-400 tracking-widest mb-2 block uppercase font-mono">• Automation At Scale</span>
          <h3 className="text-3xl md:text-4xl font-bold text-[#111611] tracking-tight" style={{ letterSpacing: '-0.02em' }}>
            Why Choose Us
          </h3>
          <p className="text-xs sm:text-sm text-neutral-500 max-w-md mx-auto mt-3 leading-relaxed">
            Delivering precision, security, and world-class tools to empower your medical and legal digital pipelines.
          </p>
        </div>
      </div>

      <div className="w-full grid grid-cols-1 lg:grid-cols-2 relative bg-white border-y border-neutral-200/60 overflow-hidden">
        {/* Left Block */}
        <div className="flex flex-col items-start justify-center p-8 sm:p-12 lg:p-16 border-b lg:border-b-0 lg:border-r border-neutral-200/60">
          {/* Card */}
          <div className="relative w-full mb-8 sm:mb-12">
            <div className="absolute inset-x-0 -bottom-4 h-16 sm:h-20 lg:h-24 bg-gradient-to-t from-white to-transparent z-10"></div>
            <CardStack items={CARDS} />
          </div>

          {/* Content */}
          <h3 className="text-xl sm:text-2xl lg:text-3xl font-medium text-[#111611] leading-tight tracking-tight">
            Intuitive Dashboard Experience <span className="text-[#0082e6]">Kyealta AI</span>{" "}
            <br/><br/>
            <span className="text-neutral-500 text-sm sm:text-base lg:text-lg leading-relaxed font-normal"> Simplify your complex workflows with our beautifully designed components that provide actionable insights out of the box.</span>
          </h3>
        </div>

        {/* Right Block */}
        <div className="flex flex-col items-center justify-start p-8 sm:p-12 lg:p-16 bg-neutral-50/50">
          {/* Content */}
          <h3 className="text-xl sm:text-2xl lg:text-3xl font-medium text-[#111611] mb-8 sm:mb-12 leading-tight tracking-tight text-center lg:text-left w-full">
            Seamless Integration Ecosystem <span className="text-[#0082e6]">Kyealta Sync</span>{" "}
            <br/><br/>
            <span className="text-neutral-500 text-sm sm:text-base lg:text-lg leading-relaxed font-normal"> Integrate effortlessly with your existing software using smart API-ready architecture and eliminate silos in seconds.</span>
          </h3>
          <div
            className={cn(
              "group relative mt-auto w-full inline-flex animate-rainbow cursor-pointer items-center justify-center rounded-2xl border-0 bg-white px-2 py-2 font-medium text-[#111611] transition-colors [background-clip:padding-box,border-box,border-box] [background-origin:border-box] [border:calc(0.08*1rem)_solid_transparent] shadow-xl",
              "before:absolute before:bottom-[8%] before:left-1/2 before:z-0 before:h-1/5 before:w-3/5 before:-translate-x-1/2 before:animate-rainbow before:bg-[linear-gradient(90deg,hsl(var(--color-1)),hsl(var(--color-5)),hsl(var(--color-3)),hsl(var(--color-4)),hsl(var(--color-2)))] before:bg-[length:200%] before:[filter:blur(calc(0.8*1rem))]"
            )}
          >
            {/* Integration List */}
            <CardContent className="p-3 sm:p-4 lg:p-6 space-y-3 sm:space-y-4 bg-white border border-neutral-100 rounded-xl z-10 w-full shadow-inner">
              {integrations.map((item, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between p-3 sm:p-4 border border-neutral-100 rounded-xl hover:bg-[#0082e6]/5 transition group/item"
                >
                  <div className="flex items-center gap-3 sm:gap-4 flex-1">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-neutral-100 flex items-center justify-center text-lg sm:text-2xl flex-shrink-0 shadow-sm border border-neutral-200">
                      {item.icon}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm sm:text-base font-bold text-[#111611] truncate">{item.name}</p>
                      <p className="text-xs sm:text-sm text-neutral-500 line-clamp-1 sm:line-clamp-2 mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                  <button className="rounded-full border border-neutral-200 p-2 sm:p-2.5 text-xs font-semibold flex-shrink-0 ml-2 bg-white shadow-sm hover:border-[#0082e6] hover:text-[#0082e6] transition-colors"><TbHeartPlus className="w-4 h-4 sm:w-5 sm:h-5" /></button>
                </div>
              ))}
            </CardContent>
          </div>
        </div>
      </div>
      
      {/* Stats and Testimonial Section */}
      <div className="mt-16 sm:mt-24 max-w-7xl mx-auto px-6 md:px-16 grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
        <div className="flex justify-center items-center p-4 sm:p-6">
          <div className="grid grid-cols-3 gap-6 sm:gap-8 lg:gap-10 w-full text-center lg:text-left divide-x divide-neutral-200">
            <div className="space-y-2 sm:space-y-3 px-4">
              <div className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#111611] tracking-tighter">99.9<span className="text-[#0082e6]">%</span></div>
              <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-neutral-500">Uptime</p>
            </div>
            <div className="space-y-2 sm:space-y-3 px-4">
              <div className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#111611] tracking-tighter">2.4<span className="text-[#0082e6]">B</span></div>
              <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-neutral-500">Data Points</p>
            </div>
            <div className="space-y-2 sm:space-y-3 px-4">
              <div className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#111611] tracking-tighter">150<span className="text-[#0082e6]">+</span></div>
              <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-neutral-500">Enterprise Clients</p>
            </div>
          </div>
        </div>
        <div className="relative p-6 sm:p-10 bg-white rounded-3xl border border-neutral-200 shadow-md">
          <blockquote className="border-l-4 border-[#0082e6] pl-6 sm:pl-8 text-neutral-600">
            <p className="text-base sm:text-lg lg:text-xl leading-relaxed italic font-serif">
              "Partnering with Kyealta has been like unlocking a new level of clinical productivity. It's the perfect fusion of security and versatility, enabling us to scale flawlessly."
            </p>
            <div className="mt-6 sm:mt-8 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-neutral-200 overflow-hidden flex-shrink-0">
                <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=200&auto=format&fit=crop" alt="CEO Portrait" className="w-full h-full object-cover" />
              </div>
              <div className="space-y-0.5">
                <cite className="block font-bold text-sm sm:text-base text-[#111611] not-italic">Marcus Vinit</cite>
                <p className="text-xs text-neutral-500 uppercase tracking-wider font-semibold">Chief Operations Officer</p>
              </div>
            </div>
          </blockquote>
        </div>
      </div>
    </section>
  )
}

let interval: any;

type Card = {
  id: number;
  name: string;
  designation: string;
  content: React.ReactNode;
};

export const CardStack = ({
  items,
  offset,
  scaleFactor,
}: {
  items: Card[];
  offset?: number;
  scaleFactor?: number;
}) => {
  const CARD_OFFSET = offset || 12;
  const SCALE_FACTOR = scaleFactor || 0.08;
  const [cards, setCards] = useState<Card[]>(items);

  useEffect(() => {
    startFlipping();

    return () => clearInterval(interval);
  }, []);
  const startFlipping = () => {
    interval = setInterval(() => {
      setCards((prevCards: Card[]) => {
        const newArray = [...prevCards]; 
        newArray.unshift(newArray.pop()!); 
        return newArray;
      });
    }, 5000);
  };

  return (
    <div className="relative mx-auto h-56 w-full md:w-96 my-4">
      {cards.map((card, index) => {
        return (
          <motion.div
            key={card.id}
            className="absolute bg-white h-56 w-full md:w-96 rounded-3xl p-6 shadow-xl border border-neutral-200 flex flex-col justify-between"
            style={{
              transformOrigin: "top center",
            }}
            animate={{
              top: index * -CARD_OFFSET,
              scale: 1 - index * SCALE_FACTOR,
              zIndex: cards.length - index,
            }}
          >
            <div className="font-normal text-neutral-600 text-sm md:text-base leading-relaxed">
              {card.content}
            </div>
            <div className="mt-4">
              <p className="text-[#111611] font-bold text-sm">
                {card.name}
              </p>
              <p className="text-[#0082e6] font-semibold text-xs tracking-wide">
                {card.designation}
              </p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};
