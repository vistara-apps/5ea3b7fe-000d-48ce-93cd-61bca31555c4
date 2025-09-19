import { Prompt } from '@/lib/types';

interface PromptCardProps {
  prompt: Prompt;
  onSelect?: (prompt: Prompt) => void;
  className?: string;
}

export function PromptCard({ prompt, onSelect, className = '' }: PromptCardProps) {
  const difficultyColors = {
    easy: 'bg-green-100 text-green-800',
    medium: 'bg-yellow-100 text-yellow-800',
    hard: 'bg-red-100 text-red-800'
  };

  return (
    <div 
      className={`bg-white rounded-lg p-4 shadow-card border border-gray-100 hover:shadow-lg transition-shadow duration-200 cursor-pointer ${className}`}
      onClick={() => onSelect?.(prompt)}
    >
      <div className="flex items-start justify-between mb-3">
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${difficultyColors[prompt.difficulty]}`}>
          {prompt.difficulty}
        </span>
        <div className="flex flex-wrap gap-1">
          {prompt.tags.slice(0, 2).map((tag) => (
            <span key={tag} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
              {tag}
            </span>
          ))}
        </div>
      </div>
      
      <p className="text-text-primary text-base leading-6 font-medium">
        {prompt.text}
      </p>
      
      <div className="mt-3 flex items-center text-sm text-gray-500">
        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
        Tap to use this prompt
      </div>
    </div>
  );
}
