"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { MultipleChoiceQuestion } from "@/app/type";

interface MCQRendererProps {
  question: MultipleChoiceQuestion;
  selectedOption?: string;
  onSelect: (option: string) => void;
  isCorrect?: boolean;
  isSubmitted: boolean;
}

export default function MCQRenderer({
  question,
  selectedOption,
  onSelect,
  isCorrect,
  isSubmitted,
}: MCQRendererProps) {
  return (
    <div className="flex flex-col lg:flex-row w-full gap-8 items-start">
      {/* Left Panel: Question & Options */}
      <div className="flex-1 w-full space-y-8">
        <div className="space-y-2">
          <h2 className="text-2xl md:text-3xl font-bold text-white">
            {question.question}
          </h2>
          {question.subtitle && (
            <p className="text-white/50 text-lg">{question.subtitle}</p>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4">
          {question.options.map((option, index) => {
            const isSelected = selectedOption === option;
            const showSuccess = isSubmitted && isSelected && isCorrect;
            const showError = isSubmitted && isSelected && !isCorrect;

            return (
              <motion.div
                key={option}
                whileHover={!isSubmitted ? { x: 4 } : {}}
                whileTap={!isSubmitted ? { scale: 0.98 } : {}}
              >
                <Button
                  variant="outline"
                  disabled={isSubmitted}
                  onClick={() => onSelect(option)}
                  className={cn(
                    "w-full justify-start p-6 text-lg h-auto border-2 transition-all duration-200",
                    "bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20",
                    isSelected && "border-teal-500 bg-teal-500/10 text-teal-400",
                    showSuccess && "border-teal-500 bg-teal-500/20 text-teal-400",
                    showError && "border-rose-500 bg-rose-500/20 text-rose-400",
                    isSubmitted && !isSelected && "opacity-50"
                  )}
                >
                  <span className={cn(
                    "flex items-center justify-center w-8 h-8 rounded-md mr-4 border text-sm font-bold",
                    isSelected ? "border-teal-500 bg-teal-500 text-white" : "border-white/20 text-white/40"
                  )}>
                    {index + 1}
                  </span>
                  {option}
                </Button>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Right Panel: AI Illustration Space */}
      <div className="w-full lg:w-[400px] aspect-square rounded-3xl bg-white/5 border-2 border-dashed border-white/10 flex items-center justify-center relative overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-br from-teal-500/5 to-transparent group-hover:opacity-100 transition-opacity" />
        
        {/* Placeholder for AI Image */}
        <div className="text-center p-8 space-y-4">
          <div className="w-16 h-16 bg-white/5 rounded-full mx-auto flex items-center justify-center text-white/20">
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <p className="text-white/30 text-sm font-medium italic">
            Visual aid for:<br/>
            <span className="text-white/50">"{question.question}"</span>
          </p>
        </div>
      </div>
    </div>
  );
}