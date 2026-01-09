'use client';

import { useQuiz } from '@/context/QuizContext';
import LandingSection from '@/components/LandingSection';
import QuizSection from '@/components/QuizSection';
import ResultSection from '@/components/ResultSection';
import DemoSection from '@/components/DemoSection';

export default function Home() {
  const { funnelStep, startQuiz } = useQuiz();

  return (
    <main className="min-h-screen relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 grid-bg" />
      <div className="absolute inset-0 spotlight" />

      {/* Navigation - always visible */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-funnel-accent to-funnel-accent-light rounded-lg flex items-center justify-center">
            <span className="text-background font-bold text-sm">M</span>
          </div>
          <span className="font-semibold text-lg">MeetingMind</span>
        </div>
        {funnelStep === 'landing' && (
          <button
            onClick={startQuiz}
            className="text-sm text-funnel-accent hover:text-funnel-accent-light transition-colors"
          >
            Take the Quiz →
          </button>
        )}
      </nav>

      {/* Content based on funnel step */}
      <div className="relative z-10">
        {funnelStep === 'landing' && <LandingSection />}
        {funnelStep === 'quiz' && <QuizSection />}
        {funnelStep === 'result' && <ResultSection />}
        {funnelStep === 'demo' && <DemoSection />}
      </div>

      {/* Footer - always visible */}
      <footer className="relative z-10 border-t border-border mt-20">
        <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-gradient-to-br from-funnel-accent to-funnel-accent-light rounded-md flex items-center justify-center">
              <span className="text-background font-bold text-xs">M</span>
            </div>
            <span className="text-muted-foreground text-sm">© 2024 MeetingMind AI</span>
          </div>
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
            <a href="#" className="hover:text-foreground transition-colors">Terms</a>
            <a href="#" className="hover:text-foreground transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
