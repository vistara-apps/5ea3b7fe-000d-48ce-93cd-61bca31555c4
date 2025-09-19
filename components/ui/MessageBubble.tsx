import { Message } from '@/lib/types';
import { formatTimeAgo } from '@/lib/utils';

interface MessageBubbleProps {
  message: Message;
  isOwn?: boolean;
  className?: string;
}

export function MessageBubble({ message, isOwn = false, className = '' }: MessageBubbleProps) {
  const bubbleClasses = isOwn
    ? 'bg-accent text-white ml-auto'
    : message.type === 'system'
    ? 'bg-gray-100 text-gray-700 mx-auto text-center'
    : message.type === 'moderator'
    ? 'bg-blue-100 text-blue-800 border border-blue-200'
    : 'bg-white text-text-primary border border-gray-200';

  const maxWidth = message.type === 'system' ? 'max-w-xs' : 'max-w-sm';

  return (
    <div className={`flex flex-col ${isOwn ? 'items-end' : 'items-start'} ${className}`}>
      <div className={`rounded-lg px-4 py-2 ${maxWidth} ${bubbleClasses} shadow-sm`}>
        {message.type !== 'system' && (
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-medium opacity-75">
              {message.anonId}
            </span>
            {message.flagged && (
              <span className="text-xs bg-red-500 text-white px-1 rounded">
                Flagged
              </span>
            )}
          </div>
        )}
        
        <p className="text-sm leading-5 break-words">
          {message.content}
        </p>
        
        {message.supportRequests && message.supportRequests.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1">
            {message.supportRequests.map((request, index) => (
              <span key={index} className="text-xs bg-pink-100 text-pink-800 px-2 py-1 rounded">
                💝 {request}
              </span>
            ))}
          </div>
        )}
      </div>
      
      <span className="text-xs text-gray-500 mt-1 px-1">
        {formatTimeAgo(message.timestamp)}
      </span>
    </div>
  );
}
