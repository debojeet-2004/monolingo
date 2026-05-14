"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { motion } from "framer-motion";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";

import { CheckCircle2, Lock } from "lucide-react";

interface LessonCardProps {
  id: string;
  title: string;
  day: number;

  isCompleted: boolean;

  isUnlocked: boolean;

  isActiveToday: boolean;

  previousLessonCompleted: boolean;
}

export default function LessonCard({
  id,
  title,
  day,
  isCompleted,
  isUnlocked,
  isActiveToday,
  previousLessonCompleted,
}: LessonCardProps) {
  const router = useRouter();

  const [open, setOpen] = useState(false);

  const [dialogType, setDialogType] = useState<
    "start" | "locked" | "future"
  >("start");

  const handleCardClick = () => {
    if (!previousLessonCompleted) {
      setDialogType("locked");
      setOpen(true);
      return;
    }

    if (!isActiveToday) {
      setDialogType("future");
      setOpen(true);
      return;
    }

    setDialogType("start");
    setOpen(true);
  };

  const handleStartLesson = () => {
    router.push(`/lesson/${id}`);
  };

  return (
    <>
      <motion.div
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.2 }}
        onClick={handleCardClick}
        className="group relative cursor-pointer"
      >
        {/* Card */}
        <div
          className={`
            relative flex h-40 w-44 flex-col items-center justify-center
            rounded-3xl border-4
            transition-all duration-300
            overflow-hidden
            ${
              isCompleted
                ? "border-lime-400 bg-lime-500/20"
                : "border-white/70 bg-[#10242a]"
            }
            ${
              !isUnlocked
                ? "opacity-40 grayscale"
                : "hover:border-lime-300 hover:shadow-[0_0_30px_rgba(132,255,0,0.18)]"
            }
          `}
        >
          {/* Animated Sparkle Background */}
          <div className="absolute inset-0 z-0 pointer-events-none">
            <div className="animate-pulse-slow absolute left-4 top-6 h-3 w-3 rounded-full bg-lime-300/70 blur-sm" />
            <div className="animate-pulse-fast absolute right-6 top-10 h-2 w-2 rounded-full bg-lime-200/60 blur-[2px]" />
            <div className="animate-pulse-mid absolute left-10 bottom-8 h-2.5 w-2.5 rounded-full bg-lime-400/60 blur-[1.5px]" />
            <div className="animate-pulse-fast absolute right-8 bottom-6 h-1.5 w-1.5 rounded-full bg-lime-300/50 blur-[1px]" />
          </div>

          {/* Completed Icon */}
          {isCompleted && (
            <CheckCircle2
              className="
                absolute right-3 top-3 z-10
                text-lime-400"
              size={20}
            />
          )}

          {/* Locked Icon */}
          {!isUnlocked && (
            <Lock
              className="
                absolute right-3 top-3 z-10
                text-white/60"
              size={18}
            />
          )}

          {/* Decorative Coins */}
          <div className="absolute z-10 left-2 top-2 flex gap-1">
            <div className="h-2.5 w-2.5 rounded-full bg-yellow-300 border border-yellow-400 shadow-md animate-bounce" />
            <div className="h-1.5 w-1.5 rounded-full bg-yellow-200 border border-yellow-300 shadow animate-bounce-slow" />
          </div>
          <div className="absolute z-10 right-4 bottom-3 flex gap-1">
            <div className="h-2 w-2 rounded-full bg-yellow-200 border border-yellow-300 shadow animate-bounce-mid" />
          </div>


          {/* Lesson Title */}
          <div className="px-3 text-center z-10">
            <h3
              className="
                text-xl font-bold
                leading-tight text-white
              "
            >
              {title}
            </h3>
          </div>

          {/* Soft Glow */}
          <div
            className="
              absolute inset-0 rounded-3xl z-0
              bg-gradient-to-b
              from-lime-400/0
              to-lime-400/10
            "
          />
        </div>

        {/* Day Badge */}
        <div
          className="
            pointer-events-none
            absolute -bottom-14 left-1/2
            -translate-x-1/2
          "
        >
          <div
            className="
              translate-y-2
              opacity-0
              transition-all duration-300
              group-hover:translate-y-0
              group-hover:opacity-100
            "
          >
            <div
              className="
                rounded-full
                bg-lime-400
                px-4 py-1.5
                text-sm font-semibold
                text-[#071218]
                shadow-lg
              "
            >
              Day {day}
            </div>
          </div>
        </div>
      </motion.div>

      

      {/* Dialog */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
        showCloseButton={false}
          className="
            border-none
            bg-[#10242a]
            text-white
          "
        >
          {/* Active Lesson */}
          {dialogType === "start" && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl">
                {isCompleted ? "Review this lesson again?" : "Ready for today’s practice?"}
                </DialogTitle>

                <DialogDescription className="pt-2 text-white/70">
                  Small daily improvements build confident speech.
                </DialogDescription>
              </DialogHeader>

              <Button
                onClick={handleStartLesson}
                className="
                  mt-4
                  bg-lime-400
                  text-black
                  hover:bg-lime-300
                "
              >
                Start Lesson
              </Button>
            </>
          )}

          {/* Locked Lesson */}
          {dialogType === "locked" && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl">
                  Complete previous lesson first
                </DialogTitle>

                <DialogDescription className="pt-2 text-white/70">
                  We recommend following the daily flow for better progress.
                </DialogDescription>
              </DialogHeader>

              <Button
                onClick={() => setOpen(false)}
                className="
                  mt-4
                  bg-white
                  hover:bg-white/90
                  font-bold
                "
              >
                Okay
              </Button>
            </>
          )}

          {/* Future Lesson */}
          {dialogType === "future" && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl">
                  Start this lesson early?
                </DialogTitle>

                <DialogDescription className="pt-2 text-white/70">
                  This lesson is scheduled for a future day, but you can still
                  practice it now.
                </DialogDescription>
              </DialogHeader>

              <div className="mt-6 flex gap-3">
                <Button
                  variant="outline"
                  onClick={() => setOpen(false)}
                  className="flex-1 text-black bg-white hover:bg-white/90 hover:text-black"
                >
                  Cancel
                </Button>

                <Button
                  onClick={handleStartLesson}
                  className="
                    flex-1
                    bg-lime-400
                    text-black
                    hover:bg-lime-300
                  "
                >
                  Start Lesson
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}