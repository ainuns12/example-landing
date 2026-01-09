'use client';

import { createContext, useContext, useState, ReactNode } from 'react';
import { ResultType } from '@/types/quiz';
import { calculateResult, quizQuestions } from '@/data/quiz-questions';

export type FunnelStep = 'landing' | 'quiz' | 'result' | 'demo';

interface QuizContextType {
  funnelStep: FunnelStep;
  currentQuestionIndex: number;
  answers: Map<string, string>;
  email: string;
  resultType: ResultType | null;
  totalQuestions: number;
  setFunnelStep: (step: FunnelStep) => void;
  setCurrentQuestionIndex: (index: number) => void;
  setAnswer: (questionId: string, answerValue: string) => void;
  setEmail: (email: string) => void;
  calculateAndSetResult: () => ResultType;
  resetQuiz: () => void;
  goToNextQuestion: () => void;
  goToPreviousQuestion: () => void;
  startQuiz: () => void;
  showResult: () => void;
  showDemo: () => void;
  goBack: () => void;
}

const QuizContext = createContext<QuizContextType | undefined>(undefined);

export function QuizProvider({ children }: { children: ReactNode }) {
  const [funnelStep, setFunnelStep] = useState<FunnelStep>('landing');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Map<string, string>>(new Map());
  const [email, setEmail] = useState('');
  const [resultType, setResultType] = useState<ResultType | null>(null);

  const totalQuestions = quizQuestions.length;

  const setAnswer = (questionId: string, answerValue: string) => {
    setAnswers(prev => {
      const newAnswers = new Map(prev);
      newAnswers.set(questionId, answerValue);
      return newAnswers;
    });
  };

  const calculateAndSetResult = () => {
    const result = calculateResult(answers);
    setResultType(result);
    return result;
  };

  const resetQuiz = () => {
    setFunnelStep('landing');
    setCurrentQuestionIndex(0);
    setAnswers(new Map());
    setEmail('');
    setResultType(null);
  };

  const goToNextQuestion = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const goToPreviousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const startQuiz = () => {
    setFunnelStep('quiz');
    setCurrentQuestionIndex(0);
  };

  const showResult = () => {
    calculateAndSetResult();
    setFunnelStep('result');
  };

  const showDemo = () => {
    setFunnelStep('demo');
  };

  const goBack = () => {
    switch (funnelStep) {
      case 'quiz':
        if (currentQuestionIndex > 0) {
          goToPreviousQuestion();
        } else {
          setFunnelStep('landing');
        }
        break;
      case 'result':
        setFunnelStep('quiz');
        break;
      case 'demo':
        setFunnelStep('result');
        break;
      default:
        break;
    }
  };

  return (
    <QuizContext.Provider
      value={{
        funnelStep,
        currentQuestionIndex,
        answers,
        email,
        resultType,
        totalQuestions,
        setFunnelStep,
        setCurrentQuestionIndex,
        setAnswer,
        setEmail,
        calculateAndSetResult,
        resetQuiz,
        goToNextQuestion,
        goToPreviousQuestion,
        startQuiz,
        showResult,
        showDemo,
        goBack,
      }}
    >
      {children}
    </QuizContext.Provider>
  );
}

export function useQuiz() {
  const context = useContext(QuizContext);
  if (context === undefined) {
    throw new Error('useQuiz must be used within a QuizProvider');
  }
  return context;
}
