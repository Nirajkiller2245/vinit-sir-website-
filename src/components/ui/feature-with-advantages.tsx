import { Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";

function Feature() {
  return (
    <div className="w-full py-20 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex gap-4 py-10 flex-col items-start">
          <div>
            <Badge>Excellence in Mobility Care</Badge>
          </div>
          <div className="flex gap-2 flex-col">
            <h2 className="text-3xl md:text-5xl tracking-tighter lg:max-w-xl font-bold text-[#111611]">
              Why Choose Us
            </h2>
            <p className="text-lg max-w-xl lg:max-w-xl leading-relaxed tracking-tight text-gray-500 mt-2">
              We are dedicated to helping you move freely and live pain-free. Our comprehensive approach ensures you receive the best care possible.
            </p>
          </div>
          <div className="flex gap-10 pt-12 flex-col w-full">
            <div className="grid grid-cols-1 md:grid-cols-2 items-start lg:grid-cols-3 gap-10">
              <div className="flex flex-row gap-6 w-full items-start">
                <div className="mt-1 flex h-8 w-8 items-center justify-center rounded-full bg-[#0EA5E9]/10 shrink-0">
                  <Check className="w-5 h-5 text-[#0EA5E9]" />
                </div>
                <div className="flex flex-col gap-1">
                  <p className="font-bold text-[#111611]">Expert Specialists</p>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    Our clinic is home to leading orthopedic and mobility experts with years of experience.
                  </p>
                </div>
              </div>
              <div className="flex flex-row gap-6 items-start">
                <div className="mt-1 flex h-8 w-8 items-center justify-center rounded-full bg-[#0EA5E9]/10 shrink-0">
                  <Check className="w-5 h-5 text-[#0EA5E9]" />
                </div>
                <div className="flex flex-col gap-1">
                  <p className="font-bold text-[#111611]">State-of-the-Art Facility</p>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    We use the latest medical technology and rehabilitation equipment for your recovery.
                  </p>
                </div>
              </div>
              <div className="flex flex-row gap-6 items-start">
                <div className="mt-1 flex h-8 w-8 items-center justify-center rounded-full bg-[#0EA5E9]/10 shrink-0">
                  <Check className="w-5 h-5 text-[#0EA5E9]" />
                </div>
                <div className="flex flex-col gap-1">
                  <p className="font-bold text-[#111611]">Personalized Care</p>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    Every patient receives a fully tailored treatment plan designed for their unique needs.
                  </p>
                </div>
              </div>
              <div className="flex flex-row gap-6 w-full items-start">
                <div className="mt-1 flex h-8 w-8 items-center justify-center rounded-full bg-[#0EA5E9]/10 shrink-0">
                  <Check className="w-5 h-5 text-[#0EA5E9]" />
                </div>
                <div className="flex flex-col gap-1">
                  <p className="font-bold text-[#111611]">Quick Booking</p>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    Easy and seamless online appointment scheduling so you never have to wait.
                  </p>
                </div>
              </div>
              <div className="flex flex-row gap-6 items-start">
                <div className="mt-1 flex h-8 w-8 items-center justify-center rounded-full bg-[#0EA5E9]/10 shrink-0">
                  <Check className="w-5 h-5 text-[#0EA5E9]" />
                </div>
                <div className="flex flex-col gap-1">
                  <p className="font-bold text-[#111611]">Proven Results</p>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    Thousands of satisfied patients have regained their mobility through our programs.
                  </p>
                </div>
              </div>
              <div className="flex flex-row gap-6 items-start">
                <div className="mt-1 flex h-8 w-8 items-center justify-center rounded-full bg-[#0EA5E9]/10 shrink-0">
                  <Check className="w-5 h-5 text-[#0EA5E9]" />
                </div>
                <div className="flex flex-col gap-1">
                  <p className="font-bold text-[#111611]">Comprehensive Services</p>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    From diagnosis to full rehabilitation, all your mobility needs are handled under one roof.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export { Feature };
