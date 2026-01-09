export interface UseCase {
  id: string;
  title: string;
  quote: string;
  contextText: string;
  visualNoteImage: string;
  visualNoteText: string;
}

export interface PersonaUseCases {
  id: string;
  name: string;
  useCases: UseCase[];
}

export const personaUseCases: PersonaUseCases[] = [
  {
    id: 'founder',
    name: 'John',
    useCases: [
      {
        id: 'board-meeting',
        title: 'Board Meeting Recap',
        quote: 'We need to hit $2.5M ARR by Q4 to greenlight our Singapore expansion.',
        contextText: 'John just wrapped a 90-minute board meeting with 3 VC investors. Key decisions were made, but his investors are too busy to read 10 pages of minutes.',
        visualNoteImage: `${process.env.NEXT_PUBLIC_ASSETS_URL}/ads-landing/default/en/john-board-meeting-note.png`,
        visualNoteText: 'Meeting.ai generates a single-page \'Board Decision Summary\'—3 key decisions, action items with owners, and next meeting agenda. John emails it within 5 minutes. His investors reply: \'This is exactly what we needed.\'',
      },
    ],
  },
  {
    id: 'manager',
    name: 'Sarah',
    useCases: [
      {
        id: 'morning-memo',
        title: 'Morning Voice Memo',
        quote: 'The Deloitte audit is Friday at 5pm. No exceptions.',
        contextText: 'It\'s 7:45am. Sarah is driving to work with 3 priorities and an urgent audit deadline on her mind. By the time she reaches her desk, she\'s already in meetings.',
        visualNoteImage: `${process.env.NEXT_PUBLIC_ASSETS_URL}/ads-landing/default/en/sarah-voice-memo-note.png`,
        visualNoteText: 'She records a 10-minute voice memo while driving. Meeting.ai creates a \'Team Daily Brief\'—today\'s 3 priorities, the urgent deadline, and who\'s doing what. Her team gets it before she even parks.',
      }
    ],
  },
  {
    id: 'freelancer',
    name: 'Mark',
    useCases: [
      {
        id: 'discovery-call',
        title: 'Discovery Call Follow-Up',
        quote: 'We have $200K budget and need to go-live by January 1st.',
        contextText: 'Mark just finished a 45-minute discovery call with a potential $200K client. He remembers the vibe, but not the details—and he has another call in 10 minutes.',
        visualNoteImage: `${process.env.NEXT_PUBLIC_ASSETS_URL}/ads-landing/default/en/mark-discovery-call-note.png`,
        visualNoteText: 'Meeting.ai generates a \'Client Needs Map\'—3 pain points quoted from the client, budget range, decision maker, and next steps. Mark sends it to the client: \'Here\'s what I heard.\' They reply: \'Wow, you really listened.\'',
      }
    ],
  },
  {
    id: 'employee',
    name: 'Lisa',
    useCases: [
      {
        id: 'workshop',
        title: 'Client Discovery Workshop',
        quote: 'We need to double our Gen Z audience by Q2 or we\'re dead.',
        contextText: 'Lisa just ran a 2-hour strategy workshop with a new client. Usually, she\'d spend another 2 hours writing up the notes. That\'s unbillable time.',
        visualNoteImage: `${process.env.NEXT_PUBLIC_ASSETS_URL}/ads-landing/default/en/lisa-workshop-note.png`,
        visualNoteText: 'Meeting.ai generates a \'Workshop Summary\'—client goals, key challenges, and a visual 6-month roadmap. She sends it within 1 hour. The client says: \'This is more organized than my internal team.\'',
      },
    ],
  },
];

export function getPersonaUseCase(roleId: string): PersonaUseCases | undefined {
  return personaUseCases.find(persona => persona.id === roleId);
}





