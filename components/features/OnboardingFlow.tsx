'use client';

import { useState } from 'react';
import { useMiniKit } from '@coinbase/minikit';
import { STRUGGLES } from '@/lib/constants';
import { generateAnonId } from '@/lib/utils';
import { useUserStore } from '@/lib/stores/userStore';
import { CallToAction } from '@/components/ui/CallToAction';
import { User } from '@/lib/types';

export function OnboardingFlow() {
  const { context } = useMiniKit();
  const { setUser, setCurrentView } = useUserStore();
  const [selectedStruggles, setSelectedStruggles] = useState<string[]>([]);
  const [step, setStep] = useState<'welcome' | 'struggles' | 'privacy' | 'complete'>('welcome');
  const [isLoading, setIsLoading] = useState(false);

  const handleStruggleToggle = (struggleId: string) => {
    setSelectedStruggles(prev => 
      prev.includes(struggleId)
        ? prev.filter(id => id !== struggleId)
        : [...prev, struggleId]
    );
  };

  const handleComplete = async () => {
    if (!context?.user?.fid || selectedStruggles.length === 0) return;
    
    setIsLoading(true);
    
    try {
      const newUser: User = {
        userId: context.user.fid.toString(),
        anonId: generateAnonId(),
        selectedStruggles,
        displayName: context.user.displayName,
        avatar: context.user.pfpUrl,
        createdAt: new Date(),
        lastActive: new Date(),
      };
      
      // Save to localStorage (in a real app, this would be an API call)
      localStorage.setItem(`carecircle_user_${newUser.userId}`, JSON.stringify(newUser));
      
      setUser(newUser);
      setCurrentView('dashboard');
    } catch (error) {
      console.error('Error completing onboarding:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const renderWelcome = () => (
    <div className="text-center animate-fade-in">
      <div className="w-20 h-20 mx-auto mb-6 bg-accent rounded-full flex items-center justify-center">
        <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
        </svg>
      </div>
      
      <h1 className="text-2xl font-bold text-text-primary mb-2">
        Welcome to CareCircle
      </h1>
      
      <p className="text-gray-600 mb-8 leading-6">
        Find your people, share your space. Anonymous mental health support circles.
      </p>
      
      <div className="bg-blue-50 rounded-lg p-4 mb-8 text-left">
        <h3 className="font-semibold text-blue-900 mb-2">How it works:</h3>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• Share anonymously with people who understand</li>
          <li>• Join small, private support groups</li>
          <li>• Professional oversight for safety</li>
          <li>• Guided prompts to help conversations</li>
        </ul>
      </div>
      
      <CallToAction
        variant="primary"
        size="lg"
        onClick={() => setStep('struggles')}
        className="w-full"
      >
        Get Started
      </CallToAction>
    </div>
  );

  const renderStruggles = () => (
    <div className="animate-slide-up">
      <div className="text-center mb-6">
        <h2 className="text-xl font-bold text-text-primary mb-2">
          What brings you here?
        </h2>
        <p className="text-gray-600 text-sm">
          Select the areas where you'd like support. This helps us match you with the right people.
        </p>
      </div>
      
      <div className="space-y-3 mb-8">
        {STRUGGLES.map((struggle) => (
          <button
            key={struggle.id}
            onClick={() => handleStruggleToggle(struggle.id)}
            className={`w-full p-4 rounded-lg border-2 text-left transition-all duration-200 ${
              selectedStruggles.includes(struggle.id)
                ? 'border-accent bg-accent/5'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <div className="flex items-start space-x-3">
              <span className="text-2xl">{struggle.icon}</span>
              <div className="flex-1">
                <h3 className="font-semibold text-text-primary">{struggle.name}</h3>
                <p className="text-sm text-gray-600 mt-1">{struggle.description}</p>
              </div>
              {selectedStruggles.includes(struggle.id) && (
                <svg className="w-5 h-5 text-accent" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              )}
            </div>
          </button>
        ))}
      </div>
      
      <div className="flex space-x-3">
        <CallToAction
          variant="outline"
          onClick={() => setStep('welcome')}
          className="flex-1"
        >
          Back
        </CallToAction>
        <CallToAction
          variant="primary"
          onClick={() => setStep('privacy')}
          disabled={selectedStruggles.length === 0}
          className="flex-1"
        >
          Continue
        </CallToAction>
      </div>
    </div>
  );

  const renderPrivacy = () => (
    <div className="animate-slide-up">
      <div className="text-center mb-6">
        <div className="w-16 h-16 mx-auto mb-4 bg-green-100 rounded-full flex items-center justify-center">
          <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
        </div>
        
        <h2 className="text-xl font-bold text-text-primary mb-2">
          Your Privacy & Safety
        </h2>
        <p className="text-gray-600 text-sm">
          We take your privacy and safety seriously.
        </p>
      </div>
      
      <div className="space-y-4 mb-8">
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <h3 className="font-semibold text-text-primary mb-2 flex items-center">
            <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
            Anonymous Identity
          </h3>
          <p className="text-sm text-gray-600">
            You'll be known by a friendly anonymous name in groups. Your real identity stays private.
          </p>
        </div>
        
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <h3 className="font-semibold text-text-primary mb-2 flex items-center">
            <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
            Professional Oversight
          </h3>
          <p className="text-sm text-gray-600">
            Licensed moderators monitor conversations for safety and provide crisis intervention when needed.
          </p>
        </div>
        
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <h3 className="font-semibold text-text-primary mb-2 flex items-center">
            <span className="w-2 h-2 bg-purple-500 rounded-full mr-2"></span>
            Safe Space Guidelines
          </h3>
          <p className="text-sm text-gray-600">
            All members agree to be respectful, supportive, and maintain confidentiality.
          </p>
        </div>
      </div>
      
      <div className="flex space-x-3">
        <CallToAction
          variant="outline"
          onClick={() => setStep('struggles')}
          className="flex-1"
        >
          Back
        </CallToAction>
        <CallToAction
          variant="primary"
          onClick={handleComplete}
          loading={isLoading}
          className="flex-1"
        >
          Join CareCircle
        </CallToAction>
      </div>
    </div>
  );

  const stepComponents = {
    welcome: renderWelcome,
    struggles: renderStruggles,
    privacy: renderPrivacy,
    complete: () => null
  };

  return (
    <div className="max-w-md mx-auto">
      {stepComponents[step]()}
    </div>
  );
}
