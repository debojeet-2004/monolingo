"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Volume2, Play, Pause } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { AudioMeaningQuestion } from "@/app/type";

interface AudioRendererProps {
  question: AudioMeaningQuestion;
  selectedOption?: string;
  onSelect: (option: string) => void;
  isCorrect?: boolean;
  isSubmitted: boolean;
}

export default function AudioRenderer({
  question,
  selectedOption,
  onSelect,
  isCorrect,
  isSubmitted,
}: AudioRendererProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (question.audioUrl) {
      // In Next.js, files in the 'public' folder are served at '/'
      // Strip 'public/' from the URL if it's there
      const cleanUrl = question.audioUrl.startsWith('public/') 
        ? question.audioUrl.replace('public/', '/') 
        : question.audioUrl;
        
      audioRef.current = new Audio(cleanUrl);
      const handleEnded = () => setIsPlaying(false);
      audioRef.current.addEventListener("ended", handleEnded);
      
      return () => {
        if (audioRef.current) {
          audioRef.current.pause();
          audioRef.current.removeEventListener("ended", handleEnded);
          audioRef.current = null;
        }
      };
    }
  }, [question.audioUrl]);

  const toggleAudio = () => {
    if (!audioRef.current) return;
    
    if (isPlaying) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      setIsPlaying(false);
    } else {
      audioRef.current.play().catch(console.error);
      setIsPlaying(true);
    }
  };

  return (
    <div className="flex flex-col lg:flex-row w-full gap-8 items-start">
      {/* Left Panel: Audio Control & Options */}
      <div className="flex-1 w-full space-y-10">
        <div className="space-y-6">
          <div className="flex flex-col gap-2">
            <span className="text-teal-400 text-sm font-medium uppercase tracking-widest">
              Listening Exercise
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-white">
              Listen and identify the word
            </h2>
          </div>

          {/* Large Audio Player Card */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 flex items-center gap-6 group hover:bg-white/10 transition-colors">
            <Button
              size="icon"
              variant="default"
              onClick={toggleAudio}
              className="w-16 h-16 rounded-2xl bg-teal-500 hover:bg-teal-400 text-white shadow-lg shadow-teal-500/20 transition-all active:scale-95"
            >
              {isPlaying ? (
                <Pause className="w-8 h-8 fill-current" />
              ) : (
                <Play className="w-8 h-8 fill-current ml-1" />
              )}
            </Button>
            
            <div className="flex-1 space-y-2">
              <div className="flex items-center gap-2">
                <Volume2 className="w-4 h-4 text-teal-400" />
                <span className="text-sm font-semibold text-white/60">Crystal Clear Audio</span>
              </div>
              <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: "0%" }}
                  animate={{ width: isPlaying ? "100%" : "0%" }}
                  transition={{ duration: isPlaying ? 2 : 0.3, ease: "linear" }}
                  className="h-full bg-teal-500"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Options Grid */}
        <div className="grid grid-cols-1 gap-3">
          {question.options.map((option, index) => {
            const isSelected = selectedOption === option;
            const showSuccess = isSubmitted && isSelected && isCorrect;
            const showError = isSubmitted && isSelected && !isCorrect;

            return (
              <Button
                key={option}
                variant="outline"
                disabled={isSubmitted}
                onClick={() => onSelect(option)}
                className={cn(
                  "w-full justify-between p-5 text-lg h-auto border-2 transition-all",
                  "bg-white/5 border-white/5 hover:bg-white/10 hover:border-white/20",
                  isSelected && "border-teal-500 bg-teal-500/10 text-teal-400",
                  showSuccess && "border-teal-500 bg-teal-500/20 text-teal-400",
                  showError && "border-rose-500 bg-rose-500/20 text-rose-400",
                  isSubmitted && !isSelected && "opacity-40"
                )}
              >
                <span className="flex items-center gap-4">
                  <span className="text-xs font-bold text-white/20">{index + 1}</span>
                  {option}
                </span>
                {isSelected && <div className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />}
              </Button>
            );
          })}
        </div>
      </div>

      {/* Right Panel: Contextual Visual */}
      <div className="w-full lg:w-[400px] aspect-square rounded-3xl bg-neutral-900 border border-white/5 flex flex-col items-center justify-center p-8 text-center space-y-6">
        <div className="relative">
          <div className="absolute -inset-4 bg-teal-500/10 rounded-full blur-xl animate-pulse" />
          <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center border border-white/10 relative">
             <Volume2 className="w-10 h-10 text-teal-500/50" />
          </div>
        </div>
        
        <div>
          <h4 className="text-white/80 font-semibold italic text-lg">"{question.japaneseWord}"</h4>
          <p className="text-white/30 text-sm mt-3 leading-relaxed">
            Focus on the subtle phonetic markers and tone. 
            Repetition helps build auditory recognition.
          </p>
        </div>
      </div>
    </div>
  );
}