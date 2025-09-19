import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function generateAnonId(): string {
  const adjectives = [
    'Brave', 'Kind', 'Gentle', 'Strong', 'Wise', 'Calm', 'Bright', 'Warm',
    'Peaceful', 'Hopeful', 'Caring', 'Resilient', 'Thoughtful', 'Compassionate'
  ];
  
  const animals = [
    'Butterfly', 'Dove', 'Owl', 'Fox', 'Deer', 'Robin', 'Swan', 'Turtle',
    'Dolphin', 'Panda', 'Koala', 'Hummingbird', 'Seal', 'Otter'
  ];
  
  const adjective = adjectives[Math.floor(Math.random() * adjectives.length)];
  const animal = animals[Math.floor(Math.random() * animals.length)];
  const number = Math.floor(Math.random() * 100);
  
  return `${adjective}${animal}${number}`;
}

export function generateGroupId(): string {
  return `group_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

export function generateSessionId(): string {
  return `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

export function generateMessageId(): string {
  return `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

export function formatTimeAgo(date: Date): string {
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
  
  if (diffInSeconds < 60) {
    return 'just now';
  }
  
  const diffInMinutes = Math.floor(diffInSeconds / 60);
  if (diffInMinutes < 60) {
    return `${diffInMinutes}m ago`;
  }
  
  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) {
    return `${diffInHours}h ago`;
  }
  
  const diffInDays = Math.floor(diffInHours / 24);
  if (diffInDays < 7) {
    return `${diffInDays}d ago`;
  }
  
  return date.toLocaleDateString();
}

export function detectCrisisKeywords(message: string): boolean {
  const crisisKeywords = [
    'suicide', 'kill myself', 'end it all', 'not worth living', 'better off dead',
    'hurt myself', 'self harm', 'cutting', 'overdose', 'can\'t go on',
    'hopeless', 'no point', 'give up', 'end the pain'
  ];
  
  const lowerMessage = message.toLowerCase();
  return crisisKeywords.some(keyword => lowerMessage.includes(keyword));
}

export function sanitizeMessage(message: string): string {
  // Remove potentially harmful content while preserving emotional expression
  return message
    .replace(/[<>]/g, '') // Remove HTML-like tags
    .replace(/javascript:/gi, '') // Remove javascript: protocols
    .trim();
}

export function getStruggleColor(struggleId: string): string {
  const colors: Record<string, string> = {
    'anxiety': 'bg-blue-100 text-blue-800',
    'depression': 'bg-purple-100 text-purple-800',
    'trauma': 'bg-red-100 text-red-800',
    'addiction': 'bg-orange-100 text-orange-800',
    'relationships': 'bg-pink-100 text-pink-800',
    'work-stress': 'bg-green-100 text-green-800',
    'grief': 'bg-gray-100 text-gray-800',
    'eating': 'bg-yellow-100 text-yellow-800',
  };
  
  return colors[struggleId] || 'bg-gray-100 text-gray-800';
}

export function validateMessage(message: string): { isValid: boolean; error?: string } {
  if (!message.trim()) {
    return { isValid: false, error: 'Message cannot be empty' };
  }
  
  if (message.length > 500) {
    return { isValid: false, error: 'Message is too long (max 500 characters)' };
  }
  
  // Check for spam patterns
  const spamPatterns = [
    /(.)\1{10,}/, // Repeated characters
    /https?:\/\/[^\s]+/gi, // URLs (for safety)
    /\b\d{10,}\b/, // Long numbers (phone numbers, etc.)
  ];
  
  for (const pattern of spamPatterns) {
    if (pattern.test(message)) {
      return { isValid: false, error: 'Message contains inappropriate content' };
    }
  }
  
  return { isValid: true };
}
