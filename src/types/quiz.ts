export interface QuizOption {
  id: string;
  label: string;
  value: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: QuizOption[];
}

export interface QuizAnswer {
  questionId: string;
  answerId: string;
  answerValue: string;
}

export type ResultType = 
  | 'meeting-overloaded'
  | 'notes-everywhere'
  | 'almost-optimized';

export interface QuizResult {
  type: ResultType;
  title: string;
  emoji: string;
  color: string;
  description: string;
  hoursLost: string;
  tips: string[];
}

export interface UserProfile {
  role: string;
  meetingFrequency: string;
  mainProblem: string;
  currentTool: string;
}






