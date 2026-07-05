'use client'

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Link } from 'react-router-dom'
import { motion } from "framer-motion";


export default function FAQs() {
  const faqItems = [
    {
      id: 'item-1',
      question: 'When should I consult an orthopaedic surgeon?',
      answer: 'You should consult a specialist if you experience persistent joint pain, limited mobility, swelling that does not improve with rest, or if you have suffered an injury like a fracture or torn ligament.',
    },
    {
      id: 'item-2',
      question: 'What is the recovery time for joint replacement surgery?',
      answer: 'Recovery time varies by patient and procedure. Generally, patients can resume light activities within 3 to 6 weeks, but full recovery may take 3 to 6 months with proper physiotherapy.',
    },
    {
      id: 'item-3',
      question: 'Do you offer minimally invasive surgeries?',
      answer: 'Yes! We specialize in arthroscopic and minimally invasive surgical techniques, which offer smaller incisions, reduced pain, and significantly faster recovery times.',
    },
    {
      id: 'item-4',
      question: 'Does insurance cover orthopaedic procedures?',
      answer: 'Yes, most major health insurance plans cover orthopaedic surgeries and treatments. Our administrative team will help you verify your coverage and process the claims seamlessly.',
    },
    {
      id: 'item-5',
      question: 'Do I need a referral to book an appointment?',
      answer: 'In most cases, you do not need a referral to book a consultation with Dr. Vinit Yadav. You can schedule an appointment directly through our online booking system or by calling our clinic.',
    },
  ];


  return (
    <section className="py-16 md:py-24 bg-white border-t border-neutral-100 rounded-3xl mt-16 mb-16 shadow-sm">
      <div className="mx-auto max-w-5xl px-6">
        <div className="grid gap-8 md:grid-cols-5 md:gap-12">
          <div className="md:col-span-2">
            <h2 className="text-[#111611] text-4xl font-black tracking-tight">FAQs</h2>
            <p className="text-neutral-500 mt-4 text-balance text-lg font-medium">
              Common questions about orthopaedic treatments and our clinic.
            </p>
            <p className="text-neutral-500 mt-6 hidden md:block">
              Can’t find what you’re looking for? Reach out to our{' '}
              <Link
                to="/contact"
                className="text-[#0EA5E9] font-bold hover:underline"
              >
                support team
              </Link>{' '}
              for assistance.
            </p>
          </div>

          <div className="md:col-span-3">
            <Accordion
              type="single"
              collapsible>
              {faqItems.map((item) => (
                <AccordionItem
                  key={item.id}
                  value={item.id}
                  className="border-b border-gray-200">
                  <AccordionTrigger className="cursor-pointer text-lg font-bold text-[#111611] hover:text-[#0EA5E9] hover:no-underline">{item.question}</AccordionTrigger>
                  <AccordionContent>
                    <BlurredStagger text={item.answer} />
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          <p className="text-neutral-500 mt-6 md:hidden">
            Can't find what you're looking for? Contact our{' '}
            <Link
              to="/contact"
              className="text-[#0EA5E9] font-bold hover:underline">
              support team
            </Link>
          </p>
        </div>
      </div>
    </section>
  )
}

 
export const BlurredStagger = ({
  text = "built by ruixen.com",
}: {
  text: string;
}) => {
  const headingText = text;
 
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.015,
      },
    },
  };
 
  const letterAnimation = {
    hidden: {
      opacity: 0,
      filter: "blur(10px)",
    },
    show: {
      opacity: 1,
      filter: "blur(0px)",
    },
  };
 
  return (
    <>
      <div className="w-full">
        <motion.p
          variants={container}
          initial="hidden"
          animate="show"
          className="text-base leading-relaxed break-words whitespace-normal text-neutral-600 font-medium pt-2 pb-4"
        >
          {headingText.split("").map((char, index) => (
            <motion.span
              key={index}
              variants={letterAnimation}
              transition={{ duration: 0.3 }}
              className="inline-block"
            >
              {char === " " ? "\u00A0" : char}
            </motion.span>
          ))}
        </motion.p>
      </div>
    </>
  );
};
