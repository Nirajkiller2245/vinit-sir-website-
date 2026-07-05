"use client";

import * as React from "react";
import { cn } from "@/lib/utils"; 
import { useNavigate } from "react-router-dom";

export interface CardItem {
  id: string | number;
  title: string;
  description: string;
  imgSrc: string;
  icon: React.ReactNode;
  linkHref: string;
}

interface ExpandingCardsProps extends React.HTMLAttributes<HTMLUListElement> {
  items: CardItem[];
  defaultActiveIndex?: number;
}

export const ExpandingCards = React.forwardRef<
  HTMLUListElement,
  ExpandingCardsProps
>(({ className, items, defaultActiveIndex = 0, ...props }, ref) => {
  const navigate = useNavigate();
  const [activeIndex, setActiveIndex] = React.useState<number | null>(
    defaultActiveIndex,
  );
  
  const [isDesktop, setIsDesktop] = React.useState(false);

  React.useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 768);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const gridStyle = React.useMemo(() => {
    if (activeIndex === null) return {};
    
    if (isDesktop) {
      const columns = items
        .map((_, index) => (index === activeIndex ? "5fr" : "1fr"))
        .join(" ");
      return { gridTemplateColumns: columns };
    } else {
      const rows = items
        .map((_, index) => (index === activeIndex ? "5fr" : "1fr"))
        .join(" ");
      return { gridTemplateRows: rows };
    }
  }, [activeIndex, items.length, isDesktop]);

  const handleInteraction = (index: number) => {
    setActiveIndex(index);
  };

  return (
    <ul
      className={cn(
        "w-full max-w-7xl gap-2",
        "grid",
        "h-[600px] md:h-[500px]",
        "transition-[grid-template-columns,grid-template-rows] duration-500 ease-out",
        className,
      )}
      style={{
        ...gridStyle,
        ...(isDesktop 
          ? { gridTemplateRows: '1fr' }
          : { gridTemplateColumns: '1fr' }
        )
      }}
      ref={ref}
      {...props}
    >
      {items.map((item, index) => (
        <li
          key={item.id}
          className={cn(
            "group relative cursor-pointer overflow-hidden rounded-3xl border border-neutral-200/40 bg-white text-black shadow-3xs hover:shadow-sm transition-shadow",
            "md:min-w-[80px]",
            "min-h-0 min-w-0"
          )}
          onMouseEnter={() => handleInteraction(index)}
          onFocus={() => handleInteraction(index)}
          onClick={() => {
            handleInteraction(index);
            if (item.linkHref && item.linkHref !== "#") {
              navigate(item.linkHref);
            }
          }}
          tabIndex={0}
          data-active={activeIndex === index}
        >
          <img
            src={item.imgSrc}
            alt={item.title}
            className="absolute inset-0 h-full w-full object-cover transition-all duration-300 ease-out group-data-[active=true]:scale-100 group-data-[active=true]:grayscale-0 scale-110 grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111611]/90 via-[#111611]/30 to-transparent" />

          <article
            className="absolute inset-0 flex flex-col justify-end gap-2 p-6"
          >
            <h3 className="hidden origin-left rotate-90 text-[10px] font-black uppercase tracking-widest text-white/80 opacity-100 transition-all duration-300 ease-out md:block group-data-[active=true]:opacity-0 font-mono mb-8">
              {item.title}
            </h3>

            <div className="text-[#0082e6] opacity-0 transition-all duration-300 delay-75 ease-out group-data-[active=true]:opacity-100 bg-white/10 w-fit p-3 rounded-xl backdrop-blur-sm border border-white/20 mb-1">
              {item.icon}
            </div>

            <h3 className="text-2xl font-bold text-white opacity-0 transition-all duration-300 delay-150 ease-out group-data-[active=true]:opacity-100 tracking-tight" style={{ letterSpacing: '-0.02em' }}>
              {item.title}
            </h3>

            <p className="w-full max-w-sm text-[13px] text-white/80 opacity-0 transition-all duration-300 delay-225 ease-out group-data-[active=true]:opacity-100 leading-relaxed font-medium">
              {item.description}
            </p>

            <div className="opacity-0 transition-all duration-300 delay-300 ease-out group-data-[active=true]:opacity-100 mt-2">
              <span className="inline-block bg-[#0EA5E9] text-white px-5 py-2 rounded-full text-sm font-bold shadow-md hover:bg-[#0284C7] transition-colors">
                View Treatment
              </span>
            </div>
          </article>
        </li>
      ))}
    </ul>
  );
});
ExpandingCards.displayName = "ExpandingCards";
