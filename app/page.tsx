'use client';

import { useState, useEffect } from 'react';
import { useMiniKit } from '@coinbase/minikit';
import { FrameContainer } from '@/components/ui/FrameContainer';
import { OnboardingFlow } from '@/components/features/OnboardingFlow';
import { GroupDashboard } from '@/components/features/GroupDashboard';
import { GroupSession } from '@/components/features/GroupSession';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import { useUserStore } from '@/lib/stores/userStore';

export default function HomePage() {
  const { context } = useMiniKit();
  const [isLoading, setIsLoading] = useState(true);
  const { user, currentView, setUser, setCurrentView } = useUserStore();

  useEffect(() => {
    // Initialize user from context or localStorage
    const initializeUser = async () => {
      try {
        if (context?.user?.fid) {
          // Check if user exists in our system
          const existingUser = localStorage.getItem(`carecircle_user_${context.user.fid}`);
          if (existingUser) {
            const userData = JSON.parse(existingUser);
            setUser(userData);
            setCurrentView(userData.groupId ? 'dashboard' : 'onboarding');
          } else {
            // New user - start onboarding
            setCurrentView('onboarding');
          }
        }
      } catch (error) {
        console.error('Error initializing user:', error);
      } finally {
        setIsLoading(false);
      }
    };

    initializeUser();
  }, [context, setUser, setCurrentView]);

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
