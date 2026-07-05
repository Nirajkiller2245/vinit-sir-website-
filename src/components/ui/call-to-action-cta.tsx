"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight } from "lucide-react";

export interface CtaCardProps extends React.HTMLAttributes<HTMLDivElement> {
  imageSrc: string;
  title: string;
  description: string;
  inputPlaceholder?: string;
  buttonText: string;
  onButtonClick?: (email: string) => void;
}

const CtaCard = React.forwardRef<HTMLDivElement, CtaCardProps>(
  (
    {
      className,
      imageSrc,
      title,
      description,
      inputPlaceholder = "Email address",
      buttonText,
      onButtonClick,
      ...props
    },
    ref
  ) => {
    const [email, setEmail] = React.useState("");

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      if (onButtonClick) {
        onButtonClick(email);
      }
    };

    const containerVariants = {
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: {
          staggerChildren: 0.2,
          delayChildren: 0.1,
        },
      },
    };

    const itemVariants = {
      hidden: { y: 20, opacity: 0 },
      visible: {
        y: 0,
        opacity: 1,
        transition: {
          type: "spring" as any,
          stiffness: 100,
          damping: 12,
        },
      },
    };

    return (
      <div
        ref={ref}
        className={cn(
          "relative w-full overflow-hidden rounded-[3.2rem] border border-[#252f25]/30 bg-[#111611] text-white shadow-2xl",
          className
        )}
        {...props}
      >
        <img
          src={imageSrc}
          alt="Background"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-40 mix-blend-overlay"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#111611]/90 via-[#111611]/70 to-transparent" />

        <motion.div
          className="relative z-10 grid h-full grid-cols-1 items-center gap-12 p-10 md:grid-cols-2 md:p-16 lg:p-24"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <div className="flex flex-col items-start text-left text-white max-w-2xl">
            <motion.h2
              className="text-3xl font-extrabold tracking-tight md:text-4xl lg:text-[3.2rem] leading-[1.12]"
              variants={itemVariants as any}
            >
              {title}
            </motion.h2>
            <motion.p
              className="mt-6 max-w-xl text-base md:text-lg text-neutral-300 leading-relaxed font-medium"
              variants={itemVariants as any}
            >
              {description}
            </motion.p>
          </div>

          <motion.div className="flex w-full max-w-lg flex-col items-start md:items-end justify-center md:ml-auto" variants={itemVariants as any}>
            <form
              onSubmit={handleSubmit}
              className="flex w-full flex-col gap-3 sm:flex-row p-1.5 bg-white/5 backdrop-blur-md rounded-full border border-white/10 shadow-inner focus-within:border-[#0082e6]/40 focus-within:ring-1 focus-within:ring-[#0082e6]/20 transition-all duration-300"
            >
              <Input
                type="email"
                placeholder={inputPlaceholder}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-12 flex-grow border-none bg-transparent text-white placeholder:text-white/40 focus-visible:ring-0 focus-visible:ring-offset-0 px-6 font-medium"
                aria-label={inputPlaceholder}
                required
              />
              <Button
                type="submit"
                size="lg"
                className="h-12 bg-[#0082e6] hover:bg-[#0072c6] text-white rounded-full px-8 uppercase tracking-widest text-[11px] font-bold group/btn shadow-md transition-all active:scale-[0.98]"
              >
                {buttonText}
                <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
              </Button>
            </form>
          </motion.div>
        </motion.div>
      </div>
    );
  }
);

CtaCard.displayName = "CtaCard";

export { CtaCard };
