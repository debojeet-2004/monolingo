"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Question } from "@/app/type";
import MCQRenderer from "../questions/mcq-renderer";
import AudioRenderer from "../questions/audio-renderer";
import PracticeRenderer from "../questions/practice-renderer";


interface LessonContentProps {
  question: Question;
  selectedOption?: string;
  onSelect: (option: string) => void;
  isSubmitted: boolean;
  isCorrect?: boolean;
}

export default function LessonContent({
  question,
  selectedOption,
  onSelect,
  isSubmitted,
  isCorrect,
}: LessonContentProps) {
  
  // Strategy pattern to render the correct question UI
  const renderQuestion = () => {
    switch (question.type) {
      case "multiple_choice":
        return (
          <MCQRenderer
            question={question}
            selectedOption={selectedOption}
            onSelect={onSelect}
            isSubmitted={isSubmitted}
            isCorrect={isCorrect}
          />
        );
      
      case "audio_meaning":
        return (
          <AudioRenderer
            question={question}
            selectedOption={selectedOption}
            onSelect={onSelect}
            isSubmitted={isSubmitted}
            isCorrect={isCorrect}
          />
        );

      case "pronunciation_practice":
        return (
          <PracticeRenderer
            question={question}
            isSubmitted={isSubmitted}
            isCorrect={isCorrect}
            onComplete={(correct) => {
              // For practice, we auto-select a "completed" state
              onSelect("completed"); 
              // The store will handle the logic once "Check" is pressed
            }}
          />
        );

      default:
        return (
          <div className="flex items-center justify-center h-64 border-2 border-dashed border-white/10 rounded-2xl">
            <p className="text-white/40">Question type not supported yet.</p>
          </div>
        );
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-6 py-12 md:py-20">
      <AnimatePresence mode="wait">
        <motion.div
          key={question.id}
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -20, opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          {renderQuestion()}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}