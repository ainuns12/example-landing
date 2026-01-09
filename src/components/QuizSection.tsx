'use client';

import { useState, useEffect } from 'react';
import { useQuiz } from '@/context/QuizContext';
import { quizQuestions } from '@/data/quiz-questions';

export default function QuizSection() {
  const { 
    currentQuestionIndex, 
    answers, 
    setAnswer, 
    goToNextQuestion, 
    totalQuestions,
    showResult,
    goBack 
  } = useQuiz();
  
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const currentQuestion = quizQuestions[currentQuestionIndex];
  const progress = ((currentQuestionIndex) / totalQuestions) * 100;

  useEffect(() => {
    // Pre-select if answer exists
    const existingAnswer = answers.get(currentQuestion.id);
    setSelectedOption(existingAnswer || null);
    setIsTransitioning(false);
  }, [currentQuestionIndex, answers, currentQuestion.id]);

  const handleOptionSelect = (optionValue: string) => {
    setSelectedOption(optionValue);
    setAnswer(currentQuestion.id, optionValue);

    // Auto-advance after selection with a small delay
    setIsTransitioning(true);
    setTimeout(() => {
      if (currentQuestionIndex < totalQuestions - 1) {
        goToNextQuestion();
      } else {
        // Calculate result and show result section
        showResult();
      }
    }, 400);
  };

  const getQuestionCategory = (questionId: string): string => {
    const categories: Record<string, string> = {
      'meeting-frequency': 'Meeting Volume',
      'main-problem': 'Pain Point',
      'note-taker': 'Current Process',
      'current-tool': 'Tools & Systems',
      'role': 'About You',
    };
    return categories[questionId] || 'Question';
  };

  return (
    <div className="min-h-screen relative">
      {/* Progress bar */}
      <div className="relative z-10 max-w-xl mx-auto px-6 pt-20 mb-8">
        <div className="flex items-center justify-between text-sm text-muted-foreground mb-2">
          <span>Question {currentQuestionIndex + 1} of {totalQuestions}</span>
          <span>{Math.round(progress)}% complete</span>
        </div>
        <div className="progress-bar h-2">
          <div 
            className="progress-fill" 
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Back button */}
      <div className="relative z-10 max-w-xl mx-auto px-6 mb-4">
        <button
          onClick={goBack}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          <span className="text-sm">Back</span>
        </button>
      </div>

      {/* Quiz content */}
      <section className="relative z-10 max-w-xl mx-auto px-6 py-8">
        <div className={`space-y-8 ${isTransitioning ? 'opacity-50' : 'animate-fade-in'}`}>
          {/* Question */}
          <div className="space-y-4">
            <span className="inline-block px-3 py-1 text-xs font-medium bg-funnel-accent/10 text-funnel-accent rounded-full">
              {getQuestionCategory(currentQuestion.id)}
            </span>
            <h1 className="text-2xl md:text-3xl font-bold leading-tight">
              {currentQuestion.question}
            </h1>
          </div>

          {/* Options */}
          <div className="space-y-3">
            {currentQuestion.options.map((option, index) => (
              <button
                key={option.id}
                onClick={() => handleOptionSelect(option.value)}
                disabled={isTransitioning}
                className={`quiz-option w-full text-left ${
                  selectedOption === option.value ? 'selected' : ''
                }`}
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="flex items-center gap-4">
                  <span className="w-8 h-8 flex items-center justify-center rounded-lg bg-secondary text-muted-foreground text-sm font-medium">
                    {String.fromCharCode(65 + index)}
                  </span>
                  <span className="text-lg">{option.label}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Help text */}
      <div className="relative z-10 max-w-xl mx-auto px-6 mt-8">
        <p className="text-center text-muted-foreground text-sm">
          Select an option to continue
        </p>
      </div>

      {/* Decorative elements */}
      <div className="absolute bottom-20 left-10 w-32 h-32 bg-funnel-accent/5 rounded-full blur-2xl" />
      <div className="absolute top-40 right-10 w-40 h-40 bg-funnel-accent/5 rounded-full blur-2xl" />
    </div>
  );
}
