"use client";

import React, { useEffect, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

// Components


// Logic & Data
import { useLessonStore } from "@/app/store/lesson-store";
import LessonCompletion from "@/app/components/lesson/lesson-completion";
import LessonHeader from "@/app/components/lesson/lesson-header";
import LessonContent from "@/app/components/lesson/lesson-content";
import LessonFooter from "@/app/components/lesson/lesson-footer";


export default function LessonPage() {
  const params = useParams();
  const router = useRouter();
  
  const {
    lessons,
    currentQuestionIndex,
    selectedOption,
    isSubmitted,
    isCorrect,
    hearts,
    streak,
    isLessonComplete,
    initializeLesson,
    selectOption,
    checkAnswer,
    nextQuestion,
    completeCurrentLesson,
  } = useLessonStore();

  // Find the lesson data and initialize the store
  useEffect(() => {
    const lessonData = lessons.find((l) => l.id === params.id);
    if (lessonData) {
      initializeLesson(lessonData);
    } else {
      router.push("/"); // Redirect if lesson not found
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.id]);

  const currentLesson = lessons.find((l) => l.id === params.id);
  if (!currentLesson) return null;

  const currentQuestion = currentLesson.questions[currentQuestionIndex];
  const totalQuestions = currentLesson.questions.length;
  const progress = ((currentQuestionIndex) / totalQuestions) * 100;

  if (isLessonComplete) {
    return (
      <LessonCompletion 
        lessonTitle={currentLesson.title}
        xpEarned={currentLesson.xpReward}
        streak={streak}
      />
    );
  }

  return (
    <div className="min-h-screen bg-background text-white flex flex-col">
      {/* 1. Header: Fixed at top */}
      <LessonHeader
        progress={progress}
        streak={streak}
        hearts={hearts}
        currentStep={currentQuestionIndex + 1}
        totalSteps={totalQuestions}
        onExit={() => router.push("/")}
      />

      {/* 2. Main Content: Centered question area */}
      <main className="flex-1 pt-20 pb-[120px] flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestionIndex}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            className="w-full"
          >
            <LessonContent
              question={currentQuestion}
              selectedOption={selectedOption}
              onSelect={selectOption}
              isSubmitted={isSubmitted}
              isCorrect={isCorrect}
            />
          </motion.div>
        </AnimatePresence>
      </main>

      {/* 3. Footer: Fixed at bottom */}
      <LessonFooter
        status={
          isSubmitted 
            ? (isCorrect ? "correct" : "incorrect") 
            : (selectedOption ? "selected" : "idle")
        }
        onCheck={checkAnswer}
        onNext={() => {
          if (currentQuestionIndex === totalQuestions - 1) {
            completeCurrentLesson();
          }
          nextQuestion();
        }}
        isLastStep={currentQuestionIndex === totalQuestions - 1}
      />
    </div>
  );
}