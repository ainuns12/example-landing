'use client';

import { useState, useEffect } from 'react';
import { useQuiz } from '@/context/QuizContext';
import { quizResults } from '@/data/quiz-questions';
import { getPersonaUseCase } from '@/data/demo-use-cases';
import Image from 'next/image';

export default function DemoSection() {
  const { resultType, answers, goBack } = useQuiz();
  const [mounted, setMounted] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<'starter' | 'pro' | 'team'>('pro');

  useEffect(() => {
    setMounted(true);
  }, []);

  const result = resultType ? quizResults[resultType] : null;
  const role = answers.get('role') || 'employee';
  const personaData = getPersonaUseCase(role);
  const useCase = personaData?.useCases[0];

  const getRoleLabel = (role: string): string => {
    const labels: Record<string, string> = {
      'founder': 'Founder',
      'manager': 'Manager',
      'freelancer': 'Freelancer',
      'employee': 'Professional',
    };
    return labels[role] || 'Professional';
  };

  const plans = [
    {
      id: 'starter' as const,
      name: 'Starter',
      price: 0,
      period: 'forever',
      description: 'For individuals getting started',
      features: [
        '5 meeting recordings/month',
        'AI summaries',
        'Basic action items',
        'Email export',
      ],
      cta: 'Start Free',
      popular: false,
    },
    {
      id: 'pro' as const,
      name: 'Pro',
      price: 19,
      period: '/month',
      description: 'For busy professionals',
      features: [
        'Unlimited recordings',
        'Advanced AI summaries',
        'Smart action items',
        'Notion & Slack sync',
        'Meeting analytics',
        'Priority support',
      ],
      cta: 'Start Free Trial',
      popular: true,
    },
    {
      id: 'team' as const,
      name: 'Team',
      price: 49,
      period: '/month',
      description: 'For growing teams',
      features: [
        'Everything in Pro',
        'Up to 10 team members',
        'Shared meeting library',
        'Team analytics',
        'Admin controls',
        'SSO integration',
      ],
      cta: 'Start Free Trial',
      popular: false,
    },
  ];

  return (
    <div className="min-h-screen relative">
      {/* Back button */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-20 mb-4">
        <button
          onClick={goBack}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          <span className="text-sm">Back to Results</span>
        </button>
      </div>

      {/* Hero */}
      <section className={`relative z-10 max-w-4xl mx-auto px-6 pt-8 pb-12 text-center ${mounted ? 'animate-slide-up' : 'opacity-0'}`}>
        {result && (
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm mb-6">
            <span>{result.emoji}</span>
            <span className="text-muted-foreground">
              Personalized for: <span className="text-funnel-accent">{result.title}</span>
            </span>
          </div>
        )}

        <h1 className="text-3xl md:text-5xl font-bold mb-4">
          {personaData?.name ? (
            <>
              See How {personaData.name}, a{' '}
              <span className="gradient-text">{getRoleLabel(role)}</span>, Uses MeetingMind
            </>
          ) : (
            <>
              Your Personalized Setup for{' '}
              <span className="gradient-text">{getRoleLabel(role)}s</span>
            </>
          )}
        </h1>

        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Based on your quiz results, here's exactly how MeetingMind will save you{' '}
          <span className="text-funnel-accent font-semibold">
            {result?.hoursLost || '3-5'} hours every week
          </span>
        </p>
      </section>

      {/* How it works */}
      <section className={`relative z-10 max-w-5xl mx-auto px-6 py-12 ${mounted ? 'animate-slide-up stagger-1' : 'opacity-0'}`}>
        <h2 className="text-2xl font-bold text-center mb-10">
          How MeetingMind Works
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              icon: '🎙️',
              title: 'Join Your Meeting',
              description: 'MeetingMind joins as a silent participant and records everything.',
            },
            {
              icon: '🤖',
              title: 'AI Does the Work',
              description: 'Get instant transcription, smart summaries, and extracted action items.',
            },
            {
              icon: '📤',
              title: 'Sync Everywhere',
              description: 'Automatically push notes to Notion, Slack, email, or your favorite tools.',
            },
          ].map((step, index) => (
            <div key={index} className="card p-6 text-center">
              <span className="text-4xl mb-4 block">{step.icon}</span>
              <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
              <p className="text-muted-foreground text-sm">{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Use Case Story */}
      {useCase && personaData && (
        <section className={`relative z-10 max-w-4xl mx-auto px-6 py-12 ${mounted ? 'animate-slide-up stagger-2' : 'opacity-0'}`}>
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold mb-3">
              Meet {personaData.name}: {useCase.title}
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              {useCase.contextText}
            </p>
          </div>

          {/* Quote highlight */}
          <div className="card p-6 mb-8 bg-gradient-to-br from-funnel-accent/10 to-transparent border-l-4 border-funnel-accent">
            <div className="flex items-start gap-3">
              <span className="text-3xl">💬</span>
              <div>
                <p className="text-lg font-medium text-foreground italic">
                  &quot;{useCase.quote}&quot;
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  — Key quote from the meeting
                </p>
              </div>
            </div>
          </div>

          {/* Visual note image */}
          <div className="card p-4 mb-6">
            <div className="relative w-full aspect-[4/3] bg-secondary rounded-lg overflow-hidden">
              <Image
                src={useCase.visualNoteImage}
                alt={`${personaData.name}'s ${useCase.title}`}
                fill
                className="object-contain"
                priority
              />
            </div>
          </div>

          {/* Result explanation */}
          <div className="card p-6 bg-green-500/5 border-green-500/20">
            <div className="flex items-start gap-3">
              <span className="text-3xl">✨</span>
              <div>
                <h3 className="font-semibold text-lg mb-2 text-green-400">How MeetingMind Helped</h3>
                <p className="text-foreground/80">
                  {useCase.visualNoteText}
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Pricing */}
      <section className={`relative z-10 max-w-5xl mx-auto px-6 py-16 ${mounted ? 'animate-slide-up stagger-3' : 'opacity-0'}`}>
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Choose Your Plan
          </h2>
          <p className="text-muted-foreground">
            Start free, upgrade when you're ready
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`card p-6 relative cursor-pointer transition-all ${selectedPlan === plan.id
                ? 'border-funnel-accent scale-[1.02]'
                : ''
                } ${plan.popular ? 'md:-mt-4 md:mb-4' : ''}`}
              onClick={() => setSelectedPlan(plan.id)}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-gradient-to-r from-funnel-accent to-funnel-accent-light text-background text-xs font-semibold rounded-full">
                  Most Popular
                </div>
              )}

              <div className="text-center mb-6">
                <h3 className="text-lg font-semibold mb-1">{plan.name}</h3>
                <p className="text-muted-foreground text-sm mb-4">{plan.description}</p>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-4xl font-bold">
                    {plan.price === 0 ? 'Free' : `$${plan.price}`}
                  </span>
                  {plan.price > 0 && (
                    <span className="text-muted-foreground">{plan.period}</span>
                  )}
                </div>
              </div>

              <ul className="space-y-3 mb-6">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-foreground/80">
                    <svg className="w-4 h-4 text-green-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-3 rounded-lg font-medium transition-all ${selectedPlan === plan.id
                  ? 'btn-primary'
                  : 'btn-secondary'
                  }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>

        {/* Trust badges */}
        <div className="mt-12 text-center space-y-4">
          <div className="flex items-center justify-center gap-6 text-muted-foreground text-sm flex-wrap">
            <span className="flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              14-day free trial
            </span>
            <span className="flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
              </svg>
              No credit card required
            </span>
            <span className="flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
              </svg>
              Cancel anytime
            </span>
          </div>
        </div>
      </section>


    </div>
  );
}
