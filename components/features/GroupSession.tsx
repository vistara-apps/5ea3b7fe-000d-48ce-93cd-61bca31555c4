'use client';

import { useState, useEffect, useRef } from 'react';
import { useUserStore } from '@/lib/stores/userStore';
import { GUIDED_PROMPTS } from '@/lib/constants';
import { generateMessageId, validateMessage, detectCrisisKeywords } from '@/lib/utils';
import { CallToAction } from '@/components/ui/CallToAction';
import { MessageBubble } from '@/components/ui/MessageBubble';
import { PromptCard } from '@/components/ui/PromptCard';
import { AvatarStack } from '@/components/ui/AvatarStack';
import { Message, Prompt } from '@/lib/types';

export function GroupSession() {
  const { user, currentGroup, setCurrentView } = useUserStore();
  const [messages, setMessages] = useState<Message[]>([]);
  const [currentPrompt, setCurrentPrompt] = useState<Prompt | null>(null);
  const [newMessage, setNewMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showPrompts, setShowPrompts] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initialize session with welcome message and first prompt
    const initializeSession = () => {
      const welcomeMessage: Message = {
        messageId: generateMessageId(),
        anonId: 'System',
        content: `Welcome to your support circle! This is a safe space for ${currentGroup?.memberAnonymizedIds.length} members to share and support each other.`,
        timestamp: new Date(),
        type: 'system'
      };

      const firstPrompt = GUIDED_PROMPTS[0];
      setCurrentPrompt(firstPrompt);
      
      const promptMessage: Message = {
        messageId: generateMessageId(),
        anonId: 'System',
        content: `Today's prompt: ${firstPrompt.text}`,
        timestamp: new Date(),
        type: 'system'
      };

      setMessages([welcomeMessage, promptMessage]);
    };

    if (currentGroup) {
      initializeSession();
    }
  }, [currentGroup]);

  useEffect(() => {
    // Scroll to bottom when new messages arrive
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async () => {
    if (!user || !currentGroup || !newMessage.trim()) return;

    const validation = validateMessage(newMessage);
    if (!validation.isValid) {
      alert(validation.error);
      return;
    }

    setIsLoading(true);

    try {
      const message: Message = {
        messageId: generateMessageId(),
        anonId: user.anonId,
        content: newMessage.trim(),
        timestamp: new Date(),
        type: 'user',
        flagged: detectCrisisKeywords(newMessage)
      };

      setMessages(prev => [...prev, message]);
      setNewMessage('');

      // If crisis keywords detected, add moderator intervention
      if (message.flagged) {
        setTimeout(() => {
          const moderatorMessage: Message = {
            messageId: generateMessageId(),
            anonId: 'Moderator',
            content: 'I noticed you might be going through a difficult time. A trained counselor will reach out to you privately. You\'re not alone in this.',
            timestamp: new Date(),
            type: 'moderator'
          };
          setMessages(prev => [...prev, moderatorMessage]);
        }, 2000);
      }

      // Simulate other group members responding (in a real app, this would be real-time)
      if (Math.random() > 0.7) {
        setTimeout(() => {
          const responses = [
            'Thank you for sharing that. I can really relate to what you\'re going through.',
            'Sending you support. You\'re brave for opening up about this.',
            'I\'ve been there too. It does get better, even when it doesn\'t feel like it.',
            'Your feelings are valid. Thank you for trusting us with this.'
          ];
          
          const randomResponse = responses[Math.floor(Math.random() * responses.length)];
          const supportMessage: Message = {
            messageId: generateMessageId(),
            anonId: currentGroup.memberAnonymizedIds[Math.floor(Math.random() * currentGroup.memberAnonymizedIds.length)],
            content: randomResponse,
            timestamp: new Date(),
            type: 'user'
          };
          
          setMessages(prev => [...prev, supportMessage]);
        }, 3000 + Math.random() * 5000);
      }

    } catch (error) {
      console.error('Error sending message:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePromptSelect = (prompt: Prompt) => {
    setCurrentPrompt(prompt);
    setShowPrompts(false);
    
    const promptMessage: Message = {
      messageId: generateMessageId(),
      anonId: 'System',
      content: `New prompt: ${prompt.text}`,
      timestamp: new Date(),
      type: 'system'
    };
    
    setMessages(prev => [...prev, promptMessage]);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  if (!currentGroup || !user) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-600">No active session found.</p>
        <CallToAction
          variant="primary"
          onClick={() => setCurrentView('dashboard')}
          className="mt-4"
        >
          Back to Dashboard
        </CallToAction>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen max-h-screen">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 p-4 flex items-center justify-between">
        <button
          onClick={() => setCurrentView('dashboard')}
          className="text-gray-600 hover:text-gray-800"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        
        <div className="text-center">
          <h1 className="font-semibold text-text-primary">Support Circle</h1>
          <div className="flex items-center justify-center space-x-2 mt-1">
            <AvatarStack count={currentGroup.currentMembers} size="sm" />
            <span className="text-xs text-gray-500">{currentGroup.currentMembers} members</span>
          </div>
        </div>
        
        <button
          onClick={() => setShowPrompts(!showPrompts)}
          className="text-gray-600 hover:text-gray-800"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </button>
      </div>

      {/* Prompts Panel */}
      {showPrompts && (
        <div className="bg-gray-50 border-b border-gray-200 p-4 max-h-48 overflow-y-auto">
          <h3 className="font-semibold text-text-primary mb-3">Choose a prompt:</h3>
          <div className="space-y-2">
            {GUIDED_PROMPTS.slice(0, 3).map((prompt) => (
              <button
                key={prompt.id}
                onClick={() => handlePromptSelect(prompt)}
                className="w-full text-left p-3 bg-white rounded-lg border border-gray-200 hover:border-accent transition-colors duration-200"
              >
                <p className="text-sm text-text-primary">{prompt.text}</p>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
        {messages.map((message) => (
          <MessageBubble
            key={message.messageId}
            message={message}
            isOwn={message.anonId === user.anonId}
          />
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Message Input */}
      <div className="bg-white border-t border-gray-200 p-4">
        <div className="flex space-x-2">
          <textarea
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Share your thoughts..."
            className="flex-1 resize-none border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
            rows={2}
            maxLength={500}
            disabled={isLoading}
          />
          <CallToAction
            variant="primary"
            onClick={handleSendMessage}
            disabled={!newMessage.trim() || isLoading}
            loading={isLoading}
            className="self-end"
          >
            Send
          </CallToAction>
        </div>
        
        <div className="flex items-center justify-between mt-2 text-xs text-gray-500">
          <span>Press Enter to send, Shift+Enter for new line</span>
          <span>{newMessage.length}/500</span>
        </div>
      </div>
    </div>
  );
}
