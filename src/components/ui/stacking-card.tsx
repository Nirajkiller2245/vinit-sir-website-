"use client";
import { ReactLenis } from "lenis/react";
import { useTransform, motion, useScroll, MotionValue } from "motion/react";
import { useRef, forwardRef } from "react";
import { cn } from "@/lib/utils";

interface ProjectData {
  title: string;
  description: string;
  link: string;
  color: string;
}

interface CardProps {
  i: number;
  title: string;
  description: string;
  url: string;
  color: string;
  progress: MotionValue<number>;
  range: [number, number];
  targetScale: number;
}

export const Card = ({
  i,
  title,
  description,
  url,
  color,
  progress,
  range,
  targetScale,
}: CardProps) => {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start end", "start start"],
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [2, 1]);
  const scale = useTransform(progress, range, [1, targetScale]);

  return (
    <div
      ref={container}
      className="h-screen flex items-center justify-center sticky top-0"
    >
      <motion.div
        style={{
          backgroundColor: color,
          scale,
          top: `calc(-5vh + ${i * 25}px)`,
        }}
        className={`flex flex-col relative -top-[25%] h-auto min-h-[350px] md:h-[450px] w-[95%] md:w-[70%] rounded-3xl p-6 md:p-10 origin-top border border-neutral-200/20 shadow-2xl overflow-hidden`}
      >
        <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-[#111611]">{title}</h2>
        <div className={`flex flex-col md:flex-row h-full mt-4 md:mt-6 gap-6 md:gap-10`}>
          <div className={`w-full md:w-[45%] relative md:top-[5%]`}>
            <p className="text-base text-neutral-800 font-medium leading-relaxed">{description}</p>
            <span className="flex items-center gap-2 pt-6">
              <a
                href={"#"}
                className="cursor-pointer text-[11px] font-black tracking-widest uppercase text-[#111611] hover:text-[#0082e6] transition-colors flex items-center gap-2"
              >
                Learn More
                <svg
                  width="22"
                  height="12"
                  viewBox="0 0 22 12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="transition-transform group-hover:translate-x-1"
                >
                  <path
                    d="M21.5303 6.53033C21.8232 6.23744 21.8232 5.76256 21.5303 5.46967L16.7574 0.696699C16.4645 0.403806 15.9896 0.403806 15.6967 0.696699C15.4038 0.989592 15.4038 1.46447 15.6967 1.75736L19.9393 6L15.6967 10.2426C15.4038 10.5355 15.4038 11.0104 15.6967 11.3033C15.9896 11.5962 16.4645 11.5962 16.7574 11.3033L21.5303 6.53033ZM0 6.75L21 6.75V5.25L0 5.25L0 6.75Z"
                    fill="currentColor"
                  />
                </svg>
              </a>
            </span>
          </div>

          <div
            className={`relative w-full h-48 md:w-[55%] md:h-full rounded-2xl overflow-hidden shadow-inner border border-neutral-900/10`}
          >
            <motion.div
              className={`w-full h-full`}
              style={{ scale: imageScale }}
            >
              <img src={url} alt="image" className="absolute inset-0 w-full h-full object-cover" />
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

interface ComponentRootProps {
  projects: ProjectData[];
}

const Component = forwardRef<HTMLElement, ComponentRootProps>(({ projects }, ref) => {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end end"],
  });

  return (
    <ReactLenis root>
      <main className="bg-[#FAF9F6]" ref={container}>
        <>
          <section className="text-[#111611] h-[70vh] w-full bg-[#FAF9F6] grid place-content-center relative overflow-hidden">
            {/* Elegant grid background */}
            <div className="absolute bottom-0 left-0 right-0 top-0 bg-[linear-gradient(to_right,#0082e61a_1px,transparent_1px),linear-gradient(to_bottom,#0082e61a_1px,transparent_1px)] bg-[size:54px_54px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>

            <motion.div 
              className="z-10 flex flex-col items-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <span className="text-[11px] font-black text-[#0082e6] tracking-widest mb-4 block uppercase font-mono">
                • Our Impact
              </span>
              <h1 className="2xl:text-6xl text-4xl px-8 font-bold text-center tracking-tight leading-[1.12]">
                Proven Excellence Across <br /> Every Discipline.
              </h1>
              <p className="text-neutral-500 max-w-lg mx-auto text-center mt-6 text-sm">
                Scroll to explore our specialized capabilities in medical, legal, and operational infrastructure.
              </p>
            </motion.div>
          </section>
        </>

        <section className="text-white w-full bg-[#FAF9F6]">
          {projects.map((project, i) => {
            const targetScale = 1 - (projects.length - i) * 0.05;
            return (
              <Card
                key={`p_${i}`}
                i={i}
                url={project.link}
                title={project.title}
                color={project.color}
                description={project.description}
                progress={scrollYProgress}
                range={[i * 0.25, 1]}
                targetScale={targetScale}
              />
            );
          })}
        </section>

        <footer className="group bg-[#FAF9F6]">
          <div className="h-20 relative z-10 grid place-content-center text-2xl rounded-tr-full rounded-tl-full"></div>
        </footer>
      </main>
    </ReactLenis>
  );
});

Component.displayName = "Component";

export default Component;
