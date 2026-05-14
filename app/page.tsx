"use client";
import LessonCard from "./components/lesson-card";
import OnboardingDialog from "./components/onboarding-dialog";
import { useLessonStore } from "./store/lesson-store";
import { Info } from "lucide-react";

export default function HomePage() {
  const lessons = useLessonStore((state) => state.lessons);
  return (
    <main className="relative min-h-screen bg-[#0a0a0a] px-4 py-8 md:px-6 md:py-16 text-white overflow-hidden selection:bg-teal-500/30">
      {/* Background UI Elements */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]" />
        {/* Glowing orbs */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80vw] max-w-[800px] h-[40vh] bg-teal-500/20 rounded-[100%] blur-[100px] opacity-60" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[100px] opacity-40 translate-x-1/3 translate-y-1/3" />
        <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-emerald-500/10 rounded-full blur-[100px] opacity-30 -translate-x-1/2 -translate-y-1/2" />
      </div>
      <div className="relative z-10 mx-auto max-w-6xl border border-white/5 bg-white/[0.02] backdrop-blur-xl p-6 md:p-20 lg:p-28 rounded-[2rem] flex flex-col items-center justify-center shadow-2xl shadow-black/50 ring-1 ring-white/5">
        <OnboardingDialog>
          <button className="absolute top-6 right-6 md:top-8 md:right-8 z-50 p-2 md:p-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors shadow-lg shadow-black/20 text-white/50 hover:text-teal-400 group">
            <Info className="w-5 h-5 md:w-6 md:h-6 transition-transform group-hover:scale-110" />
          </button>
        </OnboardingDialog>
        <div className="w-full flex flex-col justify-center items-center mb-12 md:mb-20 text-center">
          <div className="mb-6 inline-flex items-center rounded-full border border-teal-500/30 bg-teal-500/10 px-4 py-1.5 text-sm font-medium text-teal-400 backdrop-blur-md shadow-[0_0_20px_rgba(20,184,166,0.1)]">
            TopSpeech Health 🌿
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white to-white/70 drop-shadow-sm pb-2">
            Clearer Speech, <br className="hidden md:block" /> Day by Day
          </h1>
          <p className="mt-6 max-w-2xl text-base md:text-xl text-white/50 leading-relaxed font-light">
            Gentle, supportive exercises designed to help you
            speak with clarity and quiet confidence.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 md:gap-6 w-full place-items-center">
          {lessons.map((lesson) => (
            <div key={lesson.id} className="w-full max-w-[280px] mx-auto">
              <LessonCard
                id={lesson.id}
                title={lesson.title}
                day={lesson.day}
                isCompleted={lesson.isCompleted}
                isUnlocked={lesson.isUnlocked}
                isActiveToday={lesson.isActiveToday}
                previousLessonCompleted={lesson.previousLessonCompleted}
              />
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}