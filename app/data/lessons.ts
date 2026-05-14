import { Lesson } from "../type";

export const lessons: Lesson[] = [
  {
    id: "speech-foundation-1",
    day: 1,
    title: "The Soft 'S' Sound",
    description: "Mastering the airflow for clear sibilant sounds without whistling.",
    duration: "5 mins",
    xpReward: 50,
    status: "active",
    progress: 0,
    isCompleted: false,
    isUnlocked: true,
    isActiveToday: true,
    previousLessonCompleted: true,
    questions: [
      {
        id: "q1",
        type: "multiple_choice",
        title: "Visual Identification",
        subtitle: "Which image shows the correct tongue placement for the 'S' sound?",
        question: "Where should the tip of your tongue be for a soft 'S'?",
        options: [
          "Pressed against the upper teeth",
          "Just behind the upper front teeth",
          "Touching the roof of the mouth",
          "Resting on the bottom lip"
        ],
        correctAnswer: "Just behind the upper front teeth",
        correctMessage: "Perfect! Keeping a small gap allows the air to flow smoothly.",
        incorrectMessage: "Not quite. If it touches the teeth, it might sound like a 'th'."
      },
      {
        id: "q2",
        type: "audio_meaning",
        title: "Auditory Discrimination",
        subtitle: "Listen closely to the subtle difference in clarity.",
        japaneseWord: "Success",
        options: ["Success", "Sussex", "Suckers", "Surface"],
        correctAnswer: "Success",
        audioUrl: "public/audio/success.mp3",
        correctMessage: "Great ear! You identified the sharp ending.",
        incorrectMessage: "That was close. Listen for the double 's' sound at the end."
      },
      {
        id: "q3",
        type: "pronunciation_practice",
        title: "Guided Speaking",
        instruction: "Repeat the phrase slowly and clearly",
        japaneseWord: "Seven Silver Swans",
        englishMeaning: "Focus on the steady flow of air",
        audioUrl: "public/audio/swans-sample.mp3"
      }
    ]
  },
  {
    id: "vowel-clarity-2",
    day: 2,
    title: "Vowel Resonance",
    description: "Opening the vocal tract for fuller 'Ah' and 'Oh' sounds.",
    duration: "4 mins",
    xpReward: 40,
    status: "active",
    progress: 0,
    isCompleted: false,
    isUnlocked: true,
    isActiveToday: false,
    previousLessonCompleted: false,
    questions: [
      {
        id: "q4",
        type: "multiple_choice",
        title: "Mouth Shape",
        question: "What is the primary goal for the 'Ah' sound?",
        options: ["Tight lips", "Wide horizontal stretch", "Vertical space", "Tongue tip up"],
        correctAnswer: "Vertical space",
        correctMessage: "Yes! Creating vertical space maximizes resonance.",
        incorrectMessage: "Try to think 'tall' rather than 'wide'."
      },
      {
        id: "q5",
        type: "pronunciation_practice",
        title: "Long Vowels",
        instruction: "Hold the vowel for 3 seconds",
        japaneseWord: "Open Ocean",
        englishMeaning: "Focus on the roundness of the 'O'",
        audioUrl: "public/audio/open-ocean.mp3"
      }
    ]
  },
  {
    id: "plosive-precision-3",
    day: 3,
    title: "Plosive Precision",
    description: "Cleaning up 'P', 'B', and 'T' sounds for crisp communication.",
    duration: "6 mins",
    xpReward: 60,
    status: "locked",
    progress: 0,
    isCompleted: false,
    isUnlocked: false,
    isActiveToday: false,
    previousLessonCompleted: false,
    questions: [
      {
        id: "q6",
        type: "audio_meaning",
        title: "Burst Check",
        japaneseWord: "Patio",
        options: ["Batio", "Patio", "Datio", "Tatio"],
        correctAnswer: "Patio",
        audioUrl: "public/audio/patio.mp3"
      },
      {
        id: "q7",
        type: "multiple_choice",
        title: "Technique",
        question: "How should the lips release air for a 'P' sound?",
        options: ["Slowly", "With a gentle burst", "By sliding sideways", "No air should escape"],
        correctAnswer: "With a gentle burst",
        correctMessage: "Spot on. It should feel like a tiny pop of air."
      },
      {
        id: "q8",
        type: "pronunciation_practice",
        title: "Final Sounds",
        instruction: "Make sure the final 't' is audible",
        japaneseWord: "The Night Flight",
        englishMeaning: "Crisp ending sounds",
        audioUrl: "public/audio/night-flight.mp3"
      }
    ]
  },
  {
    id: "nasal-airflow-4",
    day: 4,
    title: "Nasal Airflow",
    description: "Balancing nasal resonance for 'M' and 'N' sounds.",
    duration: "5 mins",
    xpReward: 50,
    status: "locked",
    progress: 0,
    isCompleted: false,
    isUnlocked: false,
    isActiveToday: false,
    previousLessonCompleted: false,
    questions: [
      {
        id: "q9",
        type: "pronunciation_practice",
        title: "Humming Start",
        instruction: "Hum for a second before starting the word",
        japaneseWord: "Morning Moon",
        englishMeaning: "Feel the vibration in your nose",
        audioUrl: "/audio/morning-moon.mp3"
      },
      {
        id: "q10",
        type: "multiple_choice",
        title: "Vibration Check",
        question: "Where should you feel the most vibration during an 'M' sound?",
        options: ["Throat", "Lips and Nose", "Chest", "Forehead"],
        correctAnswer: "Lips and Nose",
        correctMessage: "Perfect. That is the sign of a healthy nasal resonance."
      }
    ]
  },
  {
    id: "rhythm-pacing-5",
    day: 5,
    title: "Rhythm & Pacing",
    description: "Putting it all together with natural sentence timing.",
    duration: "7 mins",
    xpReward: 100,
    status: "locked",
    progress: 0,
    isCompleted: false,
    isUnlocked: false,
    isActiveToday: false,
    previousLessonCompleted: false,
    questions: [
      {
        id: "q11",
        type: "audio_meaning",
        title: "Pacing Check",
        japaneseWord: "Yesterday was sunny.",
        options: ["Too fast", "Too slow", "Natural pace"],
        correctAnswer: "Natural pace",
        audioUrl: "public/audio/sunny.mp3"
      },
      {
        id: "q12",
        type: "multiple_choice",
        title: "Stressed Syllables",
        question: "In the word 'Beautiful', which syllable is emphasized?",
        options: ["BEAU-tiful", "beau-TI-ful", "beauti-FUL"],
        correctAnswer: "BEAU-tiful"
      },
      {
        id: "q13",
        type: "pronunciation_practice",
        title: "Final Review",
        instruction: "Read the sentence with confidence",
        japaneseWord: "Communication is key to connection.",
        englishMeaning: "Full sentence flow",
        audioUrl: "public/audio/communication.mp3"
      }
    ]
  }
];