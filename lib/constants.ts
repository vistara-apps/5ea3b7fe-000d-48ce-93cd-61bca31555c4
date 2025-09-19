import { Struggle, Prompt, CrisisProtocol } from './types';

export const STRUGGLES: Struggle[] = [
  {
    id: 'anxiety',
    name: 'Anxiety & Panic',
    description: 'Overwhelming worry, panic attacks, social anxiety',
    icon: '😰',
    color: 'bg-blue-100 text-blue-800',
    category: 'anxiety'
  },
  {
    id: 'depression',
    name: 'Depression & Mood',
    description: 'Persistent sadness, low energy, hopelessness',
    icon: '😔',
    color: 'bg-purple-100 text-purple-800',
    category: 'depression'
  },
  {
    id: 'trauma',
    name: 'Trauma & PTSD',
    description: 'Past traumatic experiences, flashbacks, triggers',
    icon: '💔',
    color: 'bg-red-100 text-red-800',
    category: 'trauma'
  },
  {
    id: 'addiction',
    name: 'Addiction & Recovery',
    description: 'Substance use, behavioral addictions, recovery journey',
    icon: '🔄',
    color: 'bg-orange-100 text-orange-800',
    category: 'addiction'
  },
  {
    id: 'relationships',
    name: 'Relationships',
    description: 'Family issues, romantic struggles, social connections',
    icon: '💕',
    color: 'bg-pink-100 text-pink-800',
    category: 'relationships'
  },
  {
    id: 'work-stress',
    name: 'Work & Stress',
    description: 'Job burnout, career anxiety, work-life balance',
    icon: '💼',
    color: 'bg-green-100 text-green-800',
    category: 'work'
  },
  {
    id: 'grief',
    name: 'Grief & Loss',
    description: 'Bereavement, major life changes, loss processing',
    icon: '🕊️',
    color: 'bg-gray-100 text-gray-800',
    category: 'other'
  },
  {
    id: 'eating',
    name: 'Eating & Body Image',
    description: 'Eating disorders, body dysmorphia, self-image',
    icon: '🪞',
    color: 'bg-yellow-100 text-yellow-800',
    category: 'other'
  }
];

export const GUIDED_PROMPTS: Prompt[] = [
  {
    id: 'check-in',
    text: "How are you feeling right now? Share what's on your mind today.",
    category: 'general',
    difficulty: 'easy',
    tags: ['check-in', 'feelings', 'present-moment']
  },
  {
    id: 'coping-strategies',
    text: "What's one coping strategy that has helped you recently? How did it work for you?",
    category: 'coping',
    difficulty: 'medium',
    tags: ['coping', 'strategies', 'self-care']
  },
  {
    id: 'support-needed',
    text: "What kind of support do you need most right now? How can this group help?",
    category: 'support',
    difficulty: 'medium',
    tags: ['support', 'needs', 'community']
  },
  {
    id: 'small-wins',
    text: "Share a small victory or positive moment from your week, no matter how tiny.",
    category: 'positive',
    difficulty: 'easy',
    tags: ['victories', 'positive', 'progress']
  },
  {
    id: 'challenges',
    text: "What's been your biggest challenge lately? How are you working through it?",
    category: 'challenges',
    difficulty: 'hard',
    tags: ['challenges', 'problem-solving', 'growth']
  },
  {
    id: 'gratitude',
    text: "What's something you're grateful for today, even if it's small?",
    category: 'gratitude',
    difficulty: 'easy',
    tags: ['gratitude', 'positive', 'mindfulness']
  }
];

export const CRISIS_PROTOCOLS: Record<string, CrisisProtocol> = {
  low: {
    level: 'low',
    actions: ['Gentle check-in', 'Provide resources', 'Monitor conversation'],
    contacts: ['Peer moderator'],
    escalationPath: ['Continue monitoring', 'Escalate if worsens']
  },
  medium: {
    level: 'medium',
    actions: ['Direct intervention', 'Private message', 'Provide crisis resources'],
    contacts: ['Licensed moderator', 'Crisis hotline'],
    escalationPath: ['Immediate professional contact', 'Follow-up required']
  },
  high: {
    level: 'high',
    actions: ['Immediate intervention', 'Crisis protocol activation', 'Emergency contacts'],
    contacts: ['Crisis counselor', 'Emergency services'],
    escalationPath: ['Immediate professional intervention', 'Safety planning']
  },
  critical: {
    level: 'critical',
    actions: ['Emergency response', 'Immediate safety measures', 'Professional intervention'],
    contacts: ['Emergency services', 'Crisis team', 'Local authorities'],
    escalationPath: ['Immediate emergency response', 'Continuous monitoring']
  }
};

export const CRISIS_RESOURCES = {
  'National Suicide Prevention Lifeline': '988',
  'Crisis Text Line': 'Text HOME to 741741',
  'SAMHSA National Helpline': '1-800-662-4357',
  'National Alliance on Mental Illness': '1-800-950-6264'
};

export const GROUP_SETTINGS = {
  MAX_MEMBERS: 8,
  MIN_MEMBERS: 3,
  SESSION_DURATION: 60, // minutes
  MAX_MESSAGE_LENGTH: 500,
  COOLDOWN_PERIOD: 24, // hours between sessions
};
