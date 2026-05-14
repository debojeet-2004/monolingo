"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, XCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface LessonFooterProps {
  status: "idle" | "selected" | "correct" | "incorrect";
  onCheck: () => void;
  onNext: () => void;
  disabled?: boolean;
  isLastStep?: boolean;
}

export default function LessonFooter({
  status,
  onCheck,
  onNext,
  disabled,
  isLastStep,
}: LessonFooterProps) {
  const isFeedbackState = status === "correct" || status === "incorrect";

  return (
    <footer className="fixed bottom-0 left-0 right-0 z-50 min-h-[100px] md:min-h-[120px] bg-background border-t border-white/5">
      <AnimatePresence mode="wait">
        {isFeedbackState ? (
          <motion.div
            key="feedback"
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className={cn(
              "absolute inset-0 flex items-center px-6 md:px-20 transition-colors duration-300",
              status === "correct" ? "bg-teal-950/40" : "bg-rose-950/40"
            )}
          >
            <div className="max-w-5xl mx-auto w-full flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className={cn(
                  "p-3 rounded-full",
                  status === "correct" ? "bg-teal-500/20" : "bg-rose-500/20"
                )}>
                  {status === "correct" ? (
                    <CheckCircle2 className="w-8 h-8 text-teal-400" />
                  ) : (
                    <XCircle className="w-8 h-8 text-rose-400" />
                  )}
                </div>
                <div>
                  <h3 className={cn(
                    "text-xl font-bold",
                    status === "correct" ? "text-teal-400" : "text-rose-400"
                  )}>
                    {status === "correct" ? "Wonderful work!" : "Keep practicing!"}
                  </h3>
                  <p className="text-white/60 text-sm hidden md:block">
                    {status === "correct" 
                      ? "You're building great momentum." 
                      : "Mistakes are just part of the journey."}
                  </p>
                </div>
              </div>

              <Button
                size="lg"
                onClick={onNext}
                className={cn(
                  "px-8 py-6 text-lg font-bold transition-all hover:scale-105 active:scale-95",
                  status === "correct" 
                    ? "bg-teal-500 hover:bg-teal-400 text-white" 
                    : "bg-rose-500 hover:bg-rose-400 text-white"
                )}
              >
                {isLastStep ? "Finish Lesson" : "Continue"}
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="action"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="h-full max-w-5xl mx-auto px-6 flex items-center justify-end w-full"
          >
            <Button
              size="lg"
              disabled={status === "idle" || disabled}
              onClick={onCheck}
              className={cn(
                "px-12 py-6 text-lg font-bold transition-all",
                status === "selected" 
                  ? "bg-teal-500 hover:bg-teal-400 text-white scale-100 shadow-[0_0_20px_rgba(20,184,166,0.3)]" 
                  : "bg-white/10 text-white/40 scale-95"
              )}
            >
              Check Answer
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}