"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { Facebook, Instagram, Linkedin, Moon, Send, Sun, Twitter } from "lucide-react"

function Footerdemo() {
  const [isDarkMode, setIsDarkMode] = React.useState(true)

  React.useEffect(() => {
    // Sync the dark mode toggle with Kyealta's dark theme
    if (isDarkMode) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [isDarkMode])

  return (
    <div className="w-full relative bg-[#0E140F] text-white transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 md:px-16 pt-12 pb-6">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4 relative z-10 text-left">
          <div className="relative">
            <h2 className="mb-4 text-2xl font-bold tracking-tight text-white">Stay Connected</h2>
            <p className="mb-6 text-neutral-400 text-sm">
              Join our newsletter for the latest updates on orthopaedic health and mobility tips.
            </p>
            <form className="relative">
              <Input
                type="email"
                placeholder="Enter your email"
                className="pr-12 backdrop-blur-sm bg-white/5 border-neutral-800 text-white placeholder-neutral-500 focus-visible:ring-[#0082e6]"
              />
              <Button
                type="submit"
                size="icon"
                className="absolute right-1 top-1 h-8 w-8 rounded-full bg-[#0082e6] hover:bg-[#0072c6] text-white transition-transform hover:scale-105"
              >
                <Send className="h-4 w-4" />
                <span className="sr-only">Subscribe</span>
              </Button>
            </form>
            <div className="absolute -right-4 top-0 h-24 w-24 rounded-full bg-[#0082e6]/10 blur-2xl pointer-events-none" />
          </div>
          <div>
            <h3 className="mb-4 text-lg font-semibold text-white">Quick Links</h3>
            <nav className="space-y-3 text-sm text-neutral-400 font-medium">
              <a href="/" className="block transition-colors hover:text-[#38bdf8]">
                Home
              </a>
              <a href="/about" className="block transition-colors hover:text-[#38bdf8]">
                About Us
              </a>
              <a href="/contact" className="block transition-colors hover:text-[#38bdf8]">
                Contact
              </a>
              <a href="https://www.doctoriduniya.com/doctor/dr-vineet-yadav-orthopedic-surgeon-varanasi?AspxAutoDetectCookieSupport=1" target="_blank" rel="noopener noreferrer" className="block transition-colors hover:text-[#38bdf8]">
                DoctoriDuniya Profile
              </a>
              <a href="https://www.justdial.com/Varanasi/Dr-Vinit-Yadav-Popular-Hospital-Near-Railway-Flyover-Bridge-Kakarmatta/0542PX542-X542-230921203557-S6F2_BZDET" target="_blank" rel="noopener noreferrer" className="block transition-colors hover:text-[#38bdf8]">
                JustDial Profile
              </a>
              <a href="https://www.hexahealth.com/varanasi/doctor/dr-vinit-yadav-orthopedic-doctor" target="_blank" rel="noopener noreferrer" className="block transition-colors hover:text-[#38bdf8]">
                HexaHealth Profile
              </a>
              <a href="https://www.popularhospital.in/doctors/dr-vinit-yadav" target="_blank" rel="noopener noreferrer" className="block transition-colors hover:text-[#38bdf8]">
                Popular Hospital
              </a>
              <a href="https://share.google/3AZ09kYVdPvYIkLyx" target="_blank" rel="noopener noreferrer" className="block transition-colors hover:text-[#38bdf8]">
                Google My Business
              </a>
            </nav>
          </div>
          <div>
            <h3 className="mb-4 text-lg font-semibold text-white">Contact Us</h3>
            <address className="space-y-3 text-sm not-italic text-neutral-400">
              <p>Popular Hospital / Om Sai Hospital</p>
              <p>Varanasi, UP, India</p>
              <p>WhatsApp / Phone: +91 8004000161</p>
              <p>Email: drvinityadav.ortho@gmail.com</p>
            </address>
          </div>
          <div className="relative">
            <h3 className="mb-4 text-lg font-semibold text-white">Follow Us</h3>
            <div className="mb-6 flex space-x-3">
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <a href="https://www.facebook.com/p/Dr-Vinit-yadav-bones-and-joints-100063672202844/" target="_blank" rel="noopener noreferrer">
                      <Button variant="outline" size="icon" className="rounded-full bg-transparent border-neutral-800 hover:bg-white/10 hover:text-white text-neutral-400">
                        <Facebook className="h-4 w-4" />
                        <span className="sr-only">Facebook</span>
                      </Button>
                    </a>
                  </TooltipTrigger>
                  <TooltipContent className="bg-[#111611] text-white border-neutral-800">
                    <p>Follow us on Facebook</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <a href="https://www.instagram.com/vinitdoctor/?hl=en" target="_blank" rel="noopener noreferrer">
                      <Button variant="outline" size="icon" className="rounded-full bg-transparent border-neutral-800 hover:bg-white/10 hover:text-white text-neutral-400">
                        <Instagram className="h-4 w-4" />
                        <span className="sr-only">Instagram</span>
                      </Button>
                    </a>
                  </TooltipTrigger>
                  <TooltipContent className="bg-[#111611] text-white border-neutral-800">
                    <p>Follow us on Instagram</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <a href="https://in.linkedin.com/in/vinit-yadav-966324a1" target="_blank" rel="noopener noreferrer">
                      <Button variant="outline" size="icon" className="rounded-full bg-transparent border-neutral-800 hover:bg-white/10 hover:text-white text-neutral-400">
                        <Linkedin className="h-4 w-4" />
                        <span className="sr-only">LinkedIn</span>
                      </Button>
                    </a>
                  </TooltipTrigger>
                  <TooltipContent className="bg-[#111611] text-white border-neutral-800">
                    <p>Connect with us on LinkedIn</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
            {/* Theming mode switch, though Kyealta is mostly unified theme, we keep it for demo purpose */}
            <div className="flex items-center space-x-3 mt-8">
              <Sun className="h-4 w-4 text-neutral-400" />
              <Switch
                id="dark-mode"
                checked={isDarkMode}
                onCheckedChange={setIsDarkMode}
                className="data-[state=checked]:bg-[#0082e6] data-[state=unchecked]:bg-neutral-800 border-neutral-800"
              />
              <Moon className="h-4 w-4 text-[#38bdf8]" />
              <Label htmlFor="dark-mode" className="sr-only">
                Toggle dark mode
              </Label>
            </div>
          </div>
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-neutral-900 pt-8 text-center md:flex-row relative z-10">
          <p className="text-[12px] text-neutral-500 font-medium">
            © 2026 Dr. Vinit Yadav. All rights reserved.
          </p>
          <nav className="flex gap-6 text-[12px] text-neutral-500 font-medium">
            <a href="#" className="transition-colors hover:text-[#38bdf8]">
              Privacy Policy
            </a>
            <a href="#" className="transition-colors hover:text-[#38bdf8]">
              Terms of Service
            </a>
            <a href="#" className="transition-colors hover:text-[#38bdf8]">
              Cookie Settings
            </a>
          </nav>
        </div>
      </div>
    </div>
  )
}

export { Footerdemo }
