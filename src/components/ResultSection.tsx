'use client';

import { useState, useEffect } from 'react';
import { useQuiz } from '@/context/QuizContext';
import { quizResults } from '@/data/quiz-questions';

export default function ResultSection() {
    const { resultType, answers, email, setEmail, showDemo, resetQuiz } = useQuiz();
    const [emailSubmitted, setEmailSubmitted] = useState(false);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!resultType) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-pulse text-muted-foreground">Loading your results...</div>
            </div>
        );
    }

    const result = quizResults[resultType];
    const role = answers.get('role') || 'professional';

    const handleEmailSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (email) {
            setEmailSubmitted(true);
            // In a real app, you'd send this to your backend
            console.log('Email submitted:', email);
        }
    };

    const getRoleLabel = (role: string): string => {
        const labels: Record<string, string> = {
            'founder': 'founders',
            'manager': 'managers',
            'freelancer': 'freelancers',
            'employee': 'professionals',
        };
        return labels[role] || 'professionals';
    };

    return (
        <div className="min-h-screen relative">
            {/* Colored glow based on result */}
            <div
                className={`absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full blur-3xl opacity-20 bg-gradient-to-b ${result.color}`}
            />

            {/* Back button */}
            <div className="relative z-10 max-w-2xl mx-auto px-6 pt-20 mb-4">
                <button
                    onClick={resetQuiz}
                    className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    <span className="text-sm">Retake Quiz</span>
                </button>
            </div>



            {/* Result content */}
            <section className={`relative z-10 max-w-2xl mx-auto px-6 py-8 ${mounted ? 'animate-scale-in' : 'opacity-0'}`}>
                {/* Result badge */}


                {/* Result card */}
                {
                    !emailSubmitted && (
                        <>
                            <div className="text-center mb-8">
                                <span className="inline-block text-6xl mb-4">{result.emoji}</span>
                                <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium bg-gradient-to-r ${result.color} text-white`}>
                                    Your Result
                                </div>
                            </div>
                            <div className="card p-8 md:p-10 space-y-6">
                                <h1 className="text-2xl md:text-3xl font-bold text-center">
                                    {result.title}
                                </h1>

                                <p className="text-lg text-foreground/80 text-center leading-relaxed">
                                    {result.description}
                                </p>

                                {/* Hours lost stat */}
                                <div className="flex items-center justify-center gap-4 py-6 border-y border-border">
                                    <div className="text-center">
                                        <div className="text-4xl md:text-5xl font-bold gradient-text">
                                            {result.hoursLost}
                                        </div>
                                        <div className="text-muted-foreground text-sm mt-1">hours lost per week</div>
                                    </div>
                                </div>

                                {/* Key insights */}
                                <div className="space-y-3">
                                    <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                                        Key Insights
                                    </h3>
                                    {result.tips.map((tip, index) => (
                                        <div
                                            key={index}
                                            className="flex items-start gap-3 p-3 rounded-lg bg-secondary/50"
                                        >
                                            <span className="w-6 h-6 flex items-center justify-center rounded-full bg-funnel-accent/20 text-funnel-accent text-xs font-bold flex-shrink-0 mt-0.5">
                                                {index + 1}
                                            </span>
                                            <span className="text-foreground/80">{tip}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </>

                    )
                }


                {/* Email Capture Section */}
                {!emailSubmitted && (
                    <div className={`mt-8 ${mounted ? 'animate-slide-up stagger-2' : 'opacity-0'}`}>
                        <div className="card p-8 space-y-5">
                            <div className="text-center space-y-2">
                                <span className="text-4xl">📧</span>
                                <h3 className="text-xl font-bold">
                                    Get Your Personalized Productivity Report
                                </h3>
                                <p className="text-muted-foreground">
                                    Enter your email to receive detailed recommendations and unlock your free trial
                                </p>
                            </div>
                            <form onSubmit={handleEmailSubmit} className="space-y-4 max-w-md mx-auto">
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Enter your email"
                                    required
                                    className="input"
                                />
                                <button type="submit" className="btn-primary w-full">
                                    Get My Report & Continue →
                                </button>
                            </form>
                            <p className="text-muted-foreground text-xs text-center">
                                No spam, ever. Unsubscribe anytime.
                            </p>
                        </div>
                    </div>
                )}

                {/* Free Trial CTA Section - Only shows after email submission */}
                {emailSubmitted && (
                    <div className={`mt-8 space-y-6 ${mounted ? 'animate-slide-up stagger-2' : 'opacity-0'}`}>
                        {/* Email confirmation */}
                        <div className="card p-5 text-center space-y-2 animate-scale-in border-green-500/30 bg-green-500/5">
                            <span className="text-3xl">✅</span>
                            <h3 className="text-lg font-semibold text-green-400">Report on its way!</h3>
                            <p className="text-muted-foreground text-sm">Check your inbox in a few minutes</p>
                        </div>

                        {/* Main CTA */}
                        <div className="p-8 rounded-2xl bg-gradient-to-b from-funnel-accent/10 to-transparent border border-funnel-accent/20 text-center space-y-4 animate-scale-in">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-funnel-accent/20 text-funnel-accent mb-2">
                                🎉 You&apos;re all set!
                            </div>
                            <h3 className="text-xl md:text-2xl font-bold">
                                {getRoleLabel(role).charAt(0).toUpperCase() + getRoleLabel(role).slice(1)} like you use MeetingMind to:
                            </h3>
                            <div className="space-y-2 text-left max-w-md mx-auto">
                                {[
                                    'Automatically record & transcribe meetings',
                                    'Generate AI summaries in seconds',
                                    'Extract action items & deadlines',
                                    'Sync to Notion, Slack, or your tools',
                                ].map((feature, index) => (
                                    <div key={index} className="feature-check text-foreground/80">
                                        {feature}
                                    </div>
                                ))}
                            </div>
                            <div className="pt-4 space-y-3">
                                <button
                                    onClick={showDemo}
                                    className="btn-primary text-lg w-full sm:w-auto"
                                >
                                    Start Free Trial →
                                </button>
                                <p className="text-muted-foreground text-sm">
                                    Free 14-day trial • No credit card required
                                </p>
                            </div>
                        </div>
                    </div>
                )}
            </section>

            {/* Decorative elements */}
            <div className="absolute bottom-20 left-10 w-32 h-32 bg-funnel-accent/5 rounded-full blur-2xl" />
            <div className="absolute top-40 right-10 w-40 h-40 bg-funnel-accent/5 rounded-full blur-2xl" />
        </div>
    );
}
