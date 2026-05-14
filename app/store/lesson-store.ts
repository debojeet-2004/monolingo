import { create } from "zustand";
import { Lesson, LessonStatus } from "../type"; // Ensure LessonStatus is imported
import { lessons as initialLessons } from "../data/lessons";

interface LessonState {
  // Data
  lessons: Lesson[];
  currentLesson: Lesson | null;
  currentQuestionIndex: number;

  // Interaction State
  selectedOption: string | undefined;
  isSubmitted: boolean;
  isCorrect: boolean | undefined;

  // Progress Stats
  hearts: number;
  streak: number;
  isLessonComplete: boolean;

  // Actions
  initializeLesson: (lesson: Lesson) => void;
  selectOption: (option: string) => void;
  checkAnswer: () => void;
  nextQuestion: () => void;
  resetStore: () => void;
  completeCurrentLesson: () => void;
}

export const useLessonStore = create<LessonState>((set, get) => ({
  lessons: initialLessons.map(l => ({ ...l })),
  currentLesson: null,
  currentQuestionIndex: 0,
  selectedOption: undefined,
  isSubmitted: false,
  isCorrect: undefined,
  hearts: 5,
  streak: 1, 
  isLessonComplete: false,

  initializeLesson: (lesson) => {
    set({
      currentLesson: lesson,
      currentQuestionIndex: 0,
      selectedOption: undefined,
      isSubmitted: false,
      isCorrect: undefined,
      isLessonComplete: false,
      hearts: lesson.questions.length,
    });
  },

  selectOption: (option) => {
    if (get().isSubmitted) return;
    set({ selectedOption: option });
  },

  checkAnswer: () => {
    const { currentLesson, currentQuestionIndex, selectedOption, hearts, streak } = get();
    if (!currentLesson || !selectedOption) return;

    const currentQuestion = currentLesson.questions[currentQuestionIndex];
    let correct = false;

    if (currentQuestion.type === "multiple_choice" || currentQuestion.type === "audio_meaning") {
      correct = selectedOption === currentQuestion.correctAnswer;
    } else if (currentQuestion.type === "pronunciation_practice") {
      correct = selectedOption === "completed";
    }

    set({
      isSubmitted: true,
      isCorrect: correct,
      hearts: correct ? hearts : Math.max(0, hearts - 1),
      streak: correct ? streak + 1 : streak,
    });
  },

  completeCurrentLesson: () => {
    const { currentLesson, lessons } = get();
    if (!currentLesson) return;

    // Mark current lesson as completed
    const updatedLessons: Lesson[] = lessons.map(lesson => {
      if (lesson.id === currentLesson.id) {
        return {
          ...lesson,
          isCompleted: true,
          status: "completed" as LessonStatus, // Added type assertion
        };
      }
      return lesson;
    });

    // Unlock next lesson (by day)
    const nextDay = currentLesson.day + 1;
    for (let i = 0; i < updatedLessons.length; i++) {
      if (updatedLessons[i].day === nextDay) {
        updatedLessons[i] = {
          ...updatedLessons[i],
          isUnlocked: true,
          status: "active" as LessonStatus, // Added type assertion
          previousLessonCompleted: true,
        };
        break;
      }
    }

    const newCurrentLesson = updatedLessons.find(l => l.id === currentLesson.id) || null;
    set({ lessons: updatedLessons, currentLesson: newCurrentLesson });
  },

  nextQuestion: () => {
    const { currentQuestionIndex, currentLesson } = get();
    if (!currentLesson) return;

    const isLastQuestion = currentQuestionIndex === currentLesson.questions.length - 1;

    if (isLastQuestion) {
      set({ isLessonComplete: true });
    } else {
      set({
        currentQuestionIndex: currentQuestionIndex + 1,
        selectedOption: undefined,
        isSubmitted: false,
        isCorrect: undefined,
      });
    }
  },

  resetStore: () => {
    set({
      currentLesson: null,
      currentQuestionIndex: 0,
      selectedOption: undefined,
      isSubmitted: false,
      isCorrect: undefined,
      isLessonComplete: false,
    });
  },
}));