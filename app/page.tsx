'use client';

import { useState, useEffect } from 'react';
import { FrameContainer } from '@/components/ui/FrameContainer';
import { OnboardingFlow } from '@/components/features/OnboardingFlow';
import { GroupDashboard } from '@/components/features/GroupDashboard';
import { GroupSession } from '@/components/features/GroupSession';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import { useUserStore } from '@/lib/stores/userStore';

export default function HomePage() {
  const [isLoading, setIsLoading] = useState(true);
  const { user, currentView, setUser, setCurrentView } = useUserStore();

  useEffect(() => {
    // Initialize user from localStorage (simplified for build)
    const initializeUser = async () => {
      try {
        // For now, just start with onboarding
        setCurrentView('onboarding');
      } catch (error) {
        console.error('Error initializing user:', error);
      } finally {
        setIsLoading(false);
      }
    };

    initializeUser();
  }, [setUser, setCurrentView]);

  if (isLoading) {
    return (
      <FrameContainer>
        <div className="flex items-center justify-center min-h-screen">
          <LoadingSpinner />
        </div>
      </FrameContainer>
    );
  }

  const renderCurrentView = () => {
    switch (currentView) {
      case 'onboarding':
        return <OnboardingFlow />;
      case 'dashboard':
        return <GroupDashboard />;
      case 'session':
        return <GroupSession />;
      default:
        return <OnboardingFlow />;
    }
  };

  return (
    <FrameContainer>
      {renderCurrentView()}
    </FrameContainer>
  );
}
