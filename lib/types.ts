export interface User {
  userId: string; // Farcaster ID
  anonId: string; // Generated for anonymity in groups
  selectedStruggles: string[];
  groupMembership?: string[];
  displayName?: string;
  avatar?: string;
  createdAt: Date;
  lastActive: Date;
}

export interface Group {
  groupId: string;
  struggleCategory: string;
  memberAnonymizedIds: string[];
  creationTimestamp: Date;
  active: boolean;
  maxMembers: number;
  currentMembers: number;
  moderatorId?: string;
}

export interface GroupSession {
  sessionId: string;
  groupId: string;
  prompt: string;
  messages: Message[];
  timestamp: Date;
  isActive: boolean;
  moderatorNotes?: string;
}

export interface Message {
  messageId: string;
  anonId: string;
  content: string;
  timestamp: Date;
  type: 'user' | 'system' | 'moderator';
  flagged?: boolean;
  supportRequests?: string[];
}

export interface Struggle {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  category: 'anxiety' | 'depression' | 'trauma' | 'addiction' | 'relationships' | 'work' | 'other';
}

export interface Prompt {
  id: string;
  text: string;
  category: string;
  difficulty: 'easy' | 'medium' | 'hard';
  tags: string[];
}

export type ViewState = 'onboarding' | 'dashboard' | 'session' | 'crisis';

export interface CrisisProtocol {
  level: 'low' | 'medium' | 'high' | 'critical';
  actions: string[];
  contacts: string[];
  escalationPath: string[];
}
