"use client";

import React, { useState, useEffect, useRef } from "react";
import { Mic, Volume2, Video, VideoOff, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { PronunciationPracticeQuestion } from "@/app/type";
import { AnimatePresence, motion } from "framer-motion";

interface PracticeRendererProps {
  question: PronunciationPracticeQuestion;
  isSubmitted: boolean;
  isCorrect?: boolean;
  onComplete: (isCorrect: boolean) => void;
}

export default function PracticeRenderer({
  question,
  isSubmitted,
  isCorrect,
  onComplete,
}: PracticeRendererProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [showMirror, setShowMirror] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (question.audioUrl) {
      const cleanUrl = question.audioUrl.startsWith('public/') 
        ? question.audioUrl.replace('public/', '/') 
        : question.audioUrl;
        
      audioRef.current = new Audio(cleanUrl);
      const handleEnded = () => setIsPlayingAudio(false);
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

  const toggleListen = () => {
    if (!audioRef.current) return;
    if (isPlayingAudio) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      setIsPlayingAudio(false);
    } else {
      audioRef.current.play().catch(console.error);
      setIsPlayingAudio(true);
    }
  };

  const toggleRecording = () => {
    if (isSubmitted) return;
    setIsRecording(!isRecording);
    
    // Simulate speech recognition finishing
    if (!isRecording) {
      setTimeout(() => {
        setIsRecording(false);
        onComplete(true); // In a real app, this would use a speech-to-text API
      }, 3000);
    }
  };

  return (
    <div className="flex flex-col lg:flex-row w-full gap-8 items-stretch">
      {/* Left Panel: Speech Content */}
      <div className="flex-1 space-y-8 flex flex-col justify-center">
        <div className="space-y-4">
          <span className="text-teal-400 text-sm font-medium uppercase tracking-widest">
            {question.instruction || "Speak this phrase"}
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
            {question.japaneseWord}
          </h2>
          <p className="text-xl text-white/40 italic">
            "{question.englishMeaning}"
          </p>
        </div>

        <div className="flex flex-col gap-6 pt-4">
          {/* Audio Reference */}
          {question.audioUrl && (
            <Button
              variant="outline"
              onClick={toggleListen}
              className="w-fit gap-2 border-white/10 bg-white/5 hover:bg-white/10 text-white/80"
            >
              <Volume2 className={cn("w-5 h-5 text-teal-400", isPlayingAudio && "animate-pulse")} />
              {isPlayingAudio ? "Playing..." : "Listen to Example"}
            </Button>
          )}

          {/* Record Button Interaction */}
          <div className="flex items-center gap-6">
            <button
              disabled={isSubmitted}
              onClick={toggleRecording}
              className={cn(
                "relative flex items-center justify-center w-24 h-24 rounded-full transition-all duration-500",
                isRecording ? "scale-110" : "hover:scale-105",
                isSubmitted ? "bg-teal-500/20 cursor-default" : "bg-teal-500 shadow-[0_0_30px_rgba(20,184,166,0.2)]"
              )}
            >
              {isRecording && (
                <motion.div
                  animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="absolute inset-0 bg-teal-400 rounded-full"
                />
              )}
              {isSubmitted ? (
                <Check className="w-10 h-10 text-teal-400" />
              ) : (
                <Mic className={cn("w-10 h-10 text-white transition-opacity", isRecording && "opacity-50")} />
              )}
            </button>
            
            <div className="flex flex-col">
              <span className="font-bold text-lg">
                {isRecording ? "Listening..." : isSubmitted ? "Recorded" : "Tap to Speak"}
              </span>
              <span className="text-sm text-white/40">
                {isRecording ? "Speak clearly now" : "Take your time"}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel: Mirror Mode / Visual Feedback */}
      <div className="w-full lg:w-[450px] aspect-[4/5] rounded-3xl bg-neutral-900 border border-white/5 relative overflow-hidden flex flex-col">
        {/* Mirror Toggle Header */}
        <div className="absolute top-4 left-4 right-4 flex justify-between items-center z-10">
          <div className="bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 flex items-center gap-2">
            <div className={cn("w-2 h-2 rounded-full", showMirror ? "bg-teal-400 animate-pulse" : "bg-white/20")} />
            <span className="text-[10px] uppercase font-bold tracking-widest text-white/70">Mirror Mode</span>
          </div>
          <Button
            size="sm"
            variant="ghost"
            className="bg-black/40 hover:bg-black/60 text-white rounded-full h-8 w-8 p-0"
            onClick={() => setShowMirror(!showMirror)}
          >
            {showMirror ? <VideoOff size={16} /> : <Video size={16} />}
          </Button>
        </div>

        {/* Mirror Content Area */}
        <div className="flex-1 flex items-center justify-center p-8 text-center">
          {showMirror ? (
            <div className="w-full h-full bg-neutral-800 rounded-2xl flex items-center justify-center">
              <p className="text-white/20 text-sm">Camera preview enabled for oral positioning</p>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="w-20 h-20 bg-teal-500/10 rounded-full mx-auto flex items-center justify-center">
                <Video className="w-8 h-8 text-teal-500/40" />
              </div>
              <div>
                <p className="text-white/60 font-medium">Visual Guidance</p>
                <p className="text-white/30 text-xs mt-2 max-w-[200px] mx-auto">
                  Enable mirror mode to see your lip and tongue positioning
                </p>
              </div>
            </div>
          )}
        </div>
        
        {/* Supportive Waveform (Only visible when recording) */}
        <AnimatePresence>
          {isRecording && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="h-24 bg-teal-500/10 border-t border-teal-500/20 flex items-center justify-center gap-1"
            >
              {[...Array(12)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={{ height: [10, 40, 15, 30, 10] }}
                  transition={{ repeat: Infinity, duration: 1, delay: i * 0.1 }}
                  className="w-1 bg-teal-400/40 rounded-full"
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}