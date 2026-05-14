"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import { Trophy, Zap, Flame, ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { useLessonStore } from "@/app/store/lesson-store";
import { Confetti } from "@/components/ui/confetti";

interface LessonCompletionProps {
  lessonTitle: string;
  xpEarned: number;
  streak: number;
}

export default function LessonCompletion({
  lessonTitle,
  xpEarned,
  streak,
}: LessonCompletionProps) {
  const router = useRouter();
  const { resetStore } = useLessonStore();

  // Explicitly typing as Variants fixes the "string is not assignable to AnimationGeneratorType" error
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { 
        staggerChildren: 0.2, 
        delayChildren: 0.3 
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { y: 20, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1, 
      transition: { 
        type: "spring", // TypeScript now knows this is specifically a "spring" type
        stiffness: 100 
      } 
    },
  };

  return (
    <div className="fixed inset-0 z-[100] bg-background flex items-center justify-center p-6">
      <Confetti
        className="absolute left-0 top-0 z-0 h-full w-full pointer-events-none"
        options={{
          particleCount: 200,
          spread: 100,
          origin: { y: 0.5 },
        }}
      />
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-md w-full text-center space-y-12 z-10 relative"
      >
        {/* Celebration Icon */}
        <motion.div variants={itemVariants} className="relative inline-block">
          <div className="absolute inset-0 bg-teal-500/20 blur-3xl rounded-full" />
          <div className="relative bg-gradient-to-b from-teal-400 to-teal-600 p-6 rounded-3xl shadow-2xl shadow-teal-500/20">
            <Trophy className="w-16 h-16 text-white" />
          </div>
        </motion.div>

        {/* Text Content */}
        <motion.div variants={itemVariants} className="space-y-4">
          <h1 className="text-4xl font-bold text-white">Lesson Complete!</h1>
          <p className="text-white/50 text-lg leading-relaxed">
            Excellent progress on <span className="text-teal-400">"{lessonTitle}"</span>. 
            Your voice is becoming more confident every day.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div variants={itemVariants} className="grid grid-cols-2 gap-4">
          <div className="bg-white/5 border border-white/10 p-6 rounded-2xl space-y-2">
            <div className="flex items-center justify-center gap-2 text-lime-400">
              <Zap className="w-5 h-5 fill-current" />
              <span className="text-sm font-bold uppercase tracking-wider">Total XP</span>
            </div>
            <p className="text-3xl font-black text-white">+{xpEarned}</p>
          </div>

          <div className="bg-white/5 border border-white/10 p-6 rounded-2xl space-y-2">
            <div className="flex items-center justify-center gap-2 text-orange-400">
              <Flame className="w-5 h-5 fill-current" />
              <span className="text-sm font-bold uppercase tracking-wider">Streak</span>
            </div>
            <p className="text-3xl font-black text-white">{streak} Days</p>
          </div>
        </motion.div>

        {/* Feedback Quote */}
        <motion.div 
          variants={itemVariants}
          className="flex items-start gap-4 bg-teal-500/5 border border-teal-500/10 p-4 rounded-xl text-left"
        >
          <CheckCircle2 className="w-5 h-5 text-teal-500 shrink-0 mt-0.5" />
          <p className="text-sm text-teal-100/70 italic">
            "Consistency is the key to speech clarity. You're doing great!"
          </p>
        </motion.div>

        {/* Action Button */}
        <motion.div variants={itemVariants} className="pt-4">
          <Button
            size="lg"
            className="w-full py-8 text-xl font-bold bg-teal-500 hover:bg-teal-400 text-white rounded-2xl transition-all hover:scale-[1.02] active:scale-[0.98] shadow-xl shadow-teal-500/20"
            onClick={() => {
              resetStore();
              router.push("/");
            }}
          >
            Continue Journey
            <ArrowRight className="ml-2 w-6 h-6" />
          </Button>
        </motion.div>
      </motion.div>
    </div>
  );
}