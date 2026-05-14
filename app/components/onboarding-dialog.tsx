"use client";

import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogTitle, DialogDescription, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Sparkles, ShieldCheck, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const slides = [
  {
    id: "direction",
    tag: "Product Direction",
    title: "Supportive Language Learning",
    description: "A redesigned experience with calmer and more supportive UX. Learning pronunciation should feel supportive, not stressful.",
    icon: Heart,
    color: "text-rose-400",
    bg: "bg-rose-500/10",
  },
  {
    id: "interaction",
    tag: "Interaction Thinking",
    title: "Short & Focused Lessons",
    description: "Enjoy short daily lessons and mobile-first interaction design. Every interaction is designed to feel lightweight, focused, and confidence-building.",
    icon: Sparkles,
    color: "text-amber-400",
    bg: "bg-amber-500/10",
  },
  {
    id: "accessibility",
    tag: "Accessibility & Innovation",
    title: "Low-Pressure Practice",
    description: "Experience listening-first learning with pronunciation-friendly exercises. Built with empathy for users practicing pronunciation and verbal confidence.",
    icon: ShieldCheck,
    color: "text-teal-400",
    bg: "bg-teal-500/10",
  }
];

export default function OnboardingDialog({ children }: { children?: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const hasSeenOnboarding = localStorage.getItem("monolingo_onboarding_seen");
    if (!hasSeenOnboarding) {
      // Small delay to let the initial animation finish before showing dialog
      const timer = setTimeout(() => setOpen(true), 500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(curr => curr + 1);
    } else {
      localStorage.setItem("monolingo_onboarding_seen", "true");
      setOpen(false);
    }
  };

  const slide = slides[currentSlide];
  const Icon = slide.icon;

  return (
    <Dialog open={open} onOpenChange={(val) => {
      if (val) {
        setCurrentSlide(0);
        setOpen(true);
      } else {
        // Block closing only if it's their first time
        const hasSeenOnboarding = localStorage.getItem("monolingo_onboarding_seen");
        if (!hasSeenOnboarding && currentSlide !== slides.length - 1) {
          return;
        }
        setOpen(false);
      }
    }}>
      {children && <DialogTrigger asChild>{children}</DialogTrigger>}
      <DialogContent
        showCloseButton={false}
        className="sm:max-w-xl p-0 overflow-hidden bg-[#0a0a0a] border-white/10 rounded-[2rem] shadow-2xl"
      >
        <div className="relative w-full aspect-[4/4] sm:aspect-[16/10] bg-neutral-900/40 flex flex-col items-center justify-center p-8">
          {/* Subtle background glow */}
          <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-teal-500/10 rounded-full blur-[100px]" />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 1.05 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 flex flex-col items-center text-center space-y-6"
            >
              <div className="space-y-4 flex flex-col items-center">
                <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-white/40">
                  {slide.tag}
                </span>
                <div className={cn("p-4 sm:p-5 rounded-3xl", slide.bg)}>
                  <Icon className={cn("w-10 h-10 sm:w-12 sm:h-12", slide.color)} />
                </div>
              </div>

              <div className="space-y-3">
                <DialogTitle className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  {slide.title}
                </DialogTitle>
                <DialogDescription className="text-base sm:text-lg text-white/60 max-w-[300px] sm:max-w-[400px] mx-auto leading-relaxed">
                  {slide.description}
                </DialogDescription>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="p-6 sm:p-8 bg-white/[0.02] border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-6 sm:gap-4">
          <div className="flex gap-2">
            {slides.map((_, i) => (
              <div
                key={i}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-300",
                  i === currentSlide ? "w-8 bg-teal-500" : "w-2 bg-white/20"
                )}
              />
            ))}
          </div>

          <Button
            onClick={handleNext}
            className="w-full sm:w-auto px-8 py-6 sm:py-5 rounded-2xl bg-teal-500 hover:bg-teal-400 text-white font-semibold text-lg sm:text-base transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(20,184,166,0.2)]"
          >
            {currentSlide === slides.length - 1 ? "Start Learning" : "Continue"}
            <ArrowRight className="ml-2 w-5 h-5 sm:w-4 sm:h-4" />
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
