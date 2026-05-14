"use client";

import React from "react";
import Link from "next/link";
import { X, Heart, Flame } from "lucide-react";
import { motion } from "framer-motion";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { 
  Tooltip, 
  TooltipContent, 
  TooltipProvider, 
  TooltipTrigger 
} from "@/components/ui/tooltip";

interface LessonHeaderProps {
  progress: number; // 0 to 100
  streak: number;
  hearts: number;
  currentStep: number;
  totalSteps: number;
  onExit?: () => void;
}

export default function LessonHeader({
  progress,
  streak,
  hearts,
  currentStep,
  totalSteps,
  onExit,
}: LessonHeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 h-20 flex items-center gap-4 md:gap-8">
        
        {/* Exit Button */}
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="text-white/40 hover:text-white hover:bg-white/10 transition-colors"
                onClick={onExit}
                asChild
              >
                <Link href="/">
                  <X className="w-6 h-6" />
                </Link>
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Exit Lesson</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>

        {/* Progress Section */}
        <div className="flex-1 flex flex-col gap-2">
          <div className="flex justify-between items-end text-[10px] md:text-xs font-medium uppercase tracking-wider text-white/30">
            <span>Progress</span>
            <span className="text-teal-400">
              {currentStep} / {totalSteps} Steps
            </span>
          </div>
          <div className="relative w-full h-3 bg-white/5 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ type: "spring", stiffness: 50, damping: 15 }}
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-teal-500 to-lime-400 rounded-full"
            />
          </div>
        </div>

        {/* Stats Section */}
        <div className="flex items-center gap-3 md:gap-6 ml-2">
          
          {/* Heart / Health */}
          <div className="flex items-center gap-1.5">
            <motion.div
              key={hearts}
              initial={{ scale: 1.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="relative"
            >
              <Heart className="w-5 h-5 md:w-6 md:h-6 text-rose-500 fill-rose-500" />
            </motion.div>
            <span className="text-sm md:text-base font-bold text-rose-500/90">
              {hearts}
            </span>
          </div>

          {/* Streak */}
          <div className="flex items-center gap-1.5 bg-white/5 px-3 py-1.5 rounded-full border border-white/10">
            <motion.div
              animate={{ 
                rotate: [0, 10, -10, 0],
                scale: [1, 1.1, 1.1, 1]
              }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            >
              <Flame className="w-4 h-4 md:w-5 md:h-5 text-orange-400 fill-orange-400" />
            </motion.div>
            <span className="text-xs md:text-sm font-bold text-orange-400">
              {streak}
            </span>
          </div>
          
        </div>
      </div>
    </header>
  );
}