// types/lesson.ts

export type LessonStatus =
    | "locked"
    | "active"
    | "completed";

export type QuestionType =
    | "multiple_choice"
    | "audio_meaning"
    | "pronunciation_practice";

//
// LESSON
//

export interface Lesson {
    id: string;

    day: number;

    title: string;

    description: string;

    duration: string;

    xpReward: number;

    status: LessonStatus;

    progress: number;

    questions: Question[];

    isCompleted: boolean;
    isUnlocked: boolean;
    isActiveToday: boolean;
    previousLessonCompleted: boolean;
}

//
// BASE QUESTION
//

export interface BaseQuestion {
    id: string;

    type: QuestionType;

    title: string;

    subtitle?: string;

    correctMessage?: string;

    incorrectMessage?: string;
}

//
// MULTIPLE CHOICE QUESTION
//

export interface MultipleChoiceQuestion
    extends BaseQuestion {
    type: "multiple_choice";

    question: string;

    options: string[];

    correctAnswer: string;
}

//
// AUDIO MEANING QUESTION
//

export interface AudioMeaningQuestion
    extends BaseQuestion {
    type: "audio_meaning";

    audioUrl?: string;

    japaneseWord: string;

    options: string[];

    correctAnswer: string;
}

//
// PRONUNCIATION PRACTICE QUESTION
//

export interface PronunciationPracticeQuestion
    extends BaseQuestion {
    type: "pronunciation_practice";

    japaneseWord: string;

    englishMeaning: string;

    audioUrl?: string;

    instruction?: string;
}

//
// QUESTION UNION TYPE
//

export type Question =
    | MultipleChoiceQuestion
    | AudioMeaningQuestion
    | PronunciationPracticeQuestion;

//
// USER PROGRESS
//

export interface UserProgress {
    streak: number;

    totalXP: number;

    completedLessons: string[];

    currentLessonId?: string;
}

//
// LESSON RESULT
//

export interface LessonResult {
    lessonId: string;

    totalQuestions: number;

    correctAnswers: number;

    earnedXP: number;

    streakEarned: number;

    completedAt: string;
}

//
// ANSWER STATE
//

export interface AnswerState {
    selectedAnswer?: string;

    isCorrect?: boolean;

    isSubmitted: boolean;
}

//
// FEEDBACK STATE
//

export interface FeedbackState {
    status: "correct" | "incorrect" | null;

    message: string;

    show: boolean;
}

//
// PROGRESS HEADER PROPS
//

export interface ProgressHeaderProps {
    progress: number;

    streak: number;
}