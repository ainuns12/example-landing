import { QuizQuestion, QuizResult, ResultType } from '@/types/quiz';

export const quizQuestions: QuizQuestion[] = [
  {
    id: 'meeting-frequency',
    question: 'How often do you attend meetings per week?',
    options: [
      { id: 'mf-1', label: '1–3 meetings', value: 'low' },
      { id: 'mf-2', label: '4–7 meetings', value: 'medium' },
      { id: 'mf-3', label: '8+ meetings', value: 'high' },
    ],
  },
  {
    id: 'main-problem',
    question: "What's your biggest problem after meetings?",
    options: [
      { id: 'mp-1', label: 'I forget action items', value: 'action-items' },
      { id: 'mp-2', label: 'Notes are messy and unorganized', value: 'messy-notes' },
      { id: 'mp-3', label: 'No meeting summary at all', value: 'no-summary' },
      { id: 'mp-4', label: "I don't review notes at all", value: 'no-review' },
    ],
  },
  {
    id: 'note-taker',
    question: 'Who usually takes meeting notes?',
    options: [
      { id: 'nt-1', label: 'Me (always)', value: 'self' },
      { id: 'nt-2', label: 'Someone else on the team', value: 'other' },
      { id: 'nt-3', label: 'Nobody 😬', value: 'nobody' },
    ],
  },
  {
    id: 'current-tool',
    question: 'Do you currently use any meeting tools?',
    options: [
      { id: 'ct-1', label: 'Notion / Google Docs', value: 'docs' },
      { id: 'ct-2', label: 'Zoom recording only', value: 'recording' },
      { id: 'ct-3', label: 'Nothing at all', value: 'nothing' },
      { id: 'ct-4', label: 'AI tools (Otter, Fireflies, etc.)', value: 'ai-tools' },
    ],
  },
  {
    id: 'role',
    question: 'What best describes you?',
    options: [
      { id: 'r-1', label: 'Founder / CEO', value: 'founder' },
      { id: 'r-2', label: 'Manager / Team Lead', value: 'manager' },
      { id: 'r-3', label: 'Freelancer / Consultant', value: 'freelancer' },
      { id: 'r-4', label: 'Employee / IC', value: 'employee' },
    ],
  },
];

export const quizResults: Record<ResultType, QuizResult> = {
  'meeting-overloaded': {
    type: 'meeting-overloaded',
    title: 'Meeting Overloaded Professional',
    emoji: '🔴',
    color: 'from-red-500 to-orange-500',
    description: "You're drowning in meetings with no system to capture what matters. Important decisions slip through the cracks, and you're constantly playing catch-up.",
    hoursLost: '5-8',
    tips: [
      'You need automated meeting capture urgently',
      'Action items are getting lost in the chaos',
      'Your cognitive load is at maximum capacity',
    ],
  },
  'notes-everywhere': {
    type: 'notes-everywhere',
    title: 'Notes Are Everywhere',
    emoji: '🟡',
    color: 'from-yellow-500 to-amber-500',
    description: "You take notes, but they're scattered across tools and rarely actionable. You spend more time organizing than doing.",
    hoursLost: '3-5',
    tips: [
      'Centralize your meeting documentation',
      'Automate the summary creation process',
      'Connect notes to your existing workflow',
    ],
  },
  'almost-optimized': {
    type: 'almost-optimized',
    title: 'Almost Optimized',
    emoji: '🟢',
    color: 'from-green-500 to-emerald-500',
    description: "You have some systems in place, but you're missing the automation that could save you hours each week and ensure nothing falls through.",
    hoursLost: '1-3',
    tips: [
      'Add AI to automate the remaining manual work',
      'Integrate with your current tools seamlessly',
      'Focus on action item extraction and follow-ups',
    ],
  },
};

export function calculateResult(answers: Map<string, string>): ResultType {
  let score = 0;
  
  // Meeting frequency scoring
  const frequency = answers.get('meeting-frequency');
  if (frequency === 'high') score += 3;
  else if (frequency === 'medium') score += 2;
  else score += 1;
  
  // Main problem scoring
  const problem = answers.get('main-problem');
  if (problem === 'no-summary' || problem === 'no-review') score += 3;
  else if (problem === 'messy-notes') score += 2;
  else score += 1;
  
  // Note taker scoring
  const noteTaker = answers.get('note-taker');
  if (noteTaker === 'nobody') score += 3;
  else if (noteTaker === 'self') score += 2;
  else score += 1;
  
  // Current tool scoring
  const tool = answers.get('current-tool');
  if (tool === 'nothing') score += 3;
  else if (tool === 'recording') score += 2;
  else if (tool === 'docs') score += 1;
  else score += 0; // ai-tools
  
  // Determine result based on score
  if (score >= 9) return 'meeting-overloaded';
  if (score >= 5) return 'notes-everywhere';
  return 'almost-optimized';
}


