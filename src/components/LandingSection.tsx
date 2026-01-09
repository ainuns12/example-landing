'use client';

import { useEffect, useState } from 'react';
import { useQuiz } from '@/context/QuizContext';

export default function LandingSection() {
  const { startQuiz } = useQuiz();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="min-h-screen relative">
      {/* Floating orbs */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-funnel-accent/10 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-funnel-accent/5 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }} />

      {/* Hero Section */}
      <section className="relative z-10 max-w-5xl mx-auto px-6 pt-16 pb-24 md:pt-24 md:pb-32">
        <div className={`text-center space-y-8 ${mounted ? 'animate-slide-up' : 'opacity-0'}`}>
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span className="text-muted-foreground">1-minute assessment</span>
          </div>

          {/* Main headline */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight">
            What's{' '}
            <span className="gradient-text">Killing</span>
            <br />
            Your Productivity
            <br />
            <span className="text-muted-foreground">in Meetings?</span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Your meetings are wasting <span className="text-funnel-accent font-semibold">5+ hours/week</span>. 
            Take our quick quiz to discover exactly where you're losing time—and how to fix it.
          </p>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button onClick={startQuiz} className="btn-primary text-lg animate-pulse-glow">
              Take the Free Quiz →
            </button>
            <p className="text-muted-foreground text-sm">
              Only 30 seconds • No signup required
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className={`grid grid-cols-3 gap-6 mt-20 max-w-3xl mx-auto ${mounted ? 'animate-slide-up stagger-2' : 'opacity-0'}`}>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold gradient-text">5.2hrs</div>
            <div className="text-sm text-muted-foreground mt-1">Avg. weekly time lost</div>
          </div>
          <div className="text-center border-x border-border">
            <div className="text-3xl md:text-4xl font-bold gradient-text">73%</div>
            <div className="text-sm text-muted-foreground mt-1">Forget action items</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold gradient-text">12k+</div>
            <div className="text-sm text-muted-foreground mt-1">Quiz takers</div>
          </div>
        </div>

        {/* Social proof */}
        <div className={`mt-20 ${mounted ? 'animate-slide-up stagger-3' : 'opacity-0'}`}>
          <p className="text-center text-muted-foreground text-sm mb-6">Trusted by teams at</p>
          <div className="flex items-center justify-center gap-8 md:gap-12 opacity-50 grayscale">
            {['Stripe', 'Notion', 'Linear', 'Vercel', 'Figma'].map((company) => (
              <span key={company} className="text-muted-foreground font-medium text-sm md:text-base">
                {company}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="relative z-10 max-w-5xl mx-auto px-6 py-20">
        <div className="card p-8 md:p-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center">
            Sound familiar? 🤔
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { icon: '😵', text: 'Back-to-back meetings leaving you exhausted' },
              { icon: '📝', text: 'Notes scattered across 5 different apps' },
              { icon: '❓', text: '"What did we decide again?" after every call' },
              { icon: '⏰', text: 'Spending 30min writing up what was said' },
              { icon: '🔄', text: 'Same topics discussed meeting after meeting' },
              { icon: '📭', text: 'Action items that never get followed up' },
            ].map((item, index) => (
              <div 
                key={index}
                className="flex items-center gap-4 p-4 rounded-lg bg-secondary/50 border border-border"
              >
                <span className="text-2xl">{item.icon}</span>
                <span className="text-foreground/80">{item.text}</span>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <button onClick={startQuiz} className="btn-secondary inline-block">
              Find out your meeting productivity score →
            </button>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="relative z-10 max-w-5xl mx-auto px-6 py-20">
        <h2 className="text-2xl md:text-3xl font-bold mb-12 text-center">
          How the Quiz Works
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              step: '01',
              title: 'Answer 5 questions',
              description: 'Quick multiple choice about your meeting habits',
            },
            {
              step: '02',
              title: 'Get your profile',
              description: 'Discover which meeting productivity type you are',
            },
            {
              step: '03',
              title: 'See your solution',
              description: 'Personalized recommendations to save hours weekly',
            },
          ].map((item, index) => (
            <div key={index} className="relative">
              <div className="text-6xl font-bold text-muted/50 absolute -top-4 -left-2">
                {item.step}
              </div>
              <div className="relative pt-8 pl-4">
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative z-10 max-w-4xl mx-auto px-6 py-20">
        <div className="text-center space-y-6 p-8 md:p-16 rounded-3xl bg-gradient-to-b from-funnel-accent/10 to-transparent border border-funnel-accent/20">
          <h2 className="text-3xl md:text-4xl font-bold">
            Ready to reclaim your time?
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Join 12,000+ professionals who discovered exactly how to make their meetings work for them.
          </p>
          <button onClick={startQuiz} className="btn-primary text-lg inline-block">
            Start the Free Quiz →
          </button>
        </div>
      </section>
    </div>
  );
}
