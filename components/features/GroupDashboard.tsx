'use client';

import { useState, useEffect } from 'react';
import { useUserStore } from '@/lib/stores/userStore';
import { STRUGGLES, GUIDED_PROMPTS } from '@/lib/constants';
import { generateGroupId } from '@/lib/utils';
import { CallToAction } from '@/components/ui/CallToAction';
import { AvatarStack } from '@/components/ui/AvatarStack';
import { Group } from '@/lib/types';

export function GroupDashboard() {
  const { user, setCurrentView, setCurrentGroup } = useUserStore();
  const [availableGroups, setAvailableGroups] = useState<Group[]>([]);
  const [userGroups, setUserGroups] = useState<Group[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading groups from API
    const loadGroups = async () => {
      setIsLoading(true);
      
      // In a real app, this would be API calls
      const mockGroups: Group[] = [
        {
          groupId: 'group_1',
          struggleCategory: 'anxiety',
          memberAnonymizedIds: ['BraveButterfly42', 'CalmOwl17', 'KindFox88'],
          creationTimestamp: new Date(Date.now() - 86400000), // 1 day ago
          active: true,
          maxMembers: 8,
          currentMembers: 3,
        },
        {
          groupId: 'group_2',
          struggleCategory: 'depression',
          memberAnonymizedIds: ['GentleDove23', 'WiseTurtle91', 'BrightRobin55', 'WarmSwan12'],
          creationTimestamp: new Date(Date.now() - 172800000), // 2 days ago
          active: true,
          maxMembers: 8,
          currentMembers: 4,
        }
      ];
      
      // Filter groups based on user's struggles
      const relevantGroups = mockGroups.filter(group => 
        user?.selectedStruggles.includes(group.struggleCategory)
      );
      
      setAvailableGroups(relevantGroups);
      setUserGroups([]); // User hasn't joined any groups yet
      setIsLoading(false);
    };

    if (user) {
      loadGroups();
    }
  }, [user]);

  const handleJoinGroup = async (group: Group) => {
    if (!user) return;
    
    try {
      // In a real app, this would be an API call
      const updatedGroup = {
        ...group,
        memberAnonymizedIds: [...group.memberAnonymizedIds, user.anonId],
        currentMembers: group.currentMembers + 1
      };
      
      setCurrentGroup(updatedGroup);
      setCurrentView('session');
    } catch (error) {
      console.error('Error joining group:', error);
    }
  };

  const handleCreateGroup = async () => {
    if (!user || user.selectedStruggles.length === 0) return;
    
    try {
      const newGroup: Group = {
        groupId: generateGroupId(),
        struggleCategory: user.selectedStruggles[0], // Use first selected struggle
        memberAnonymizedIds: [user.anonId],
        creationTimestamp: new Date(),
        active: true,
        maxMembers: 8,
        currentMembers: 1,
      };
      
      setCurrentGroup(newGroup);
      setCurrentView('session');
    } catch (error) {
      console.error('Error creating group:', error);
    }
  };

  const getStruggleInfo = (categoryId: string) => {
    return STRUGGLES.find(s => s.id === categoryId) || STRUGGLES[0];
  };

  if (isLoading) {
    return (
      <div className="animate-pulse space-y-4">
        <div className="h-8 bg-gray-200 rounded w-3/4"></div>
        <div className="space-y-3">
          <div className="h-24 bg-gray-200 rounded"></div>
          <div className="h-24 bg-gray-200 rounded"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="text-center">
        <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-accent to-primary rounded-full flex items-center justify-center text-white text-xl font-bold">
          {user?.anonId?.charAt(0) || 'A'}
        </div>
        <h1 className="text-xl font-bold text-text-primary mb-1">
          Welcome, {user?.anonId}
        </h1>
        <p className="text-gray-600 text-sm">
          Find your support circle
        </p>
      </div>

      {/* User's Active Groups */}
      {userGroups.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold text-text-primary mb-3">
            Your Circles
          </h2>
          <div className="space-y-3">
            {userGroups.map((group) => {
              const struggle = getStruggleInfo(group.struggleCategory);
              return (
                <div key={group.groupId} className="bg-white rounded-lg p-4 shadow-card border border-gray-100">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl">{struggle.icon}</span>
                      <div>
                        <h3 className="font-semibold text-text-primary">{struggle.name}</h3>
                        <p className="text-sm text-gray-600">{group.currentMembers} members</p>
                      </div>
                    </div>
                    <AvatarStack count={group.currentMembers} size="sm" />
                  </div>
                  <CallToAction
                    variant="primary"
                    size="sm"
                    onClick={() => {
                      setCurrentGroup(group);
                      setCurrentView('session');
                    }}
                    className="w-full"
                  >
                    Join Session
                  </CallToAction>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Available Groups */}
      <div>
        <h2 className="text-lg font-semibold text-text-primary mb-3">
          Available Circles
        </h2>
        
        {availableGroups.length > 0 ? (
          <div className="space-y-3 mb-4">
            {availableGroups.map((group) => {
              const struggle = getStruggleInfo(group.struggleCategory);
              return (
                <div key={group.groupId} className="bg-white rounded-lg p-4 shadow-card border border-gray-100 hover:shadow-lg transition-shadow duration-200">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl">{struggle.icon}</span>
                      <div>
                        <h3 className="font-semibold text-text-primary">{struggle.name}</h3>
                        <p className="text-sm text-gray-600">
                          {group.currentMembers}/{group.maxMembers} members
                        </p>
                      </div>
                    </div>
                    <AvatarStack count={group.currentMembers} size="sm" />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500">
                      Active • Safe space
                    </span>
                    <CallToAction
                      variant="outline"
                      size="sm"
                      onClick={() => handleJoinGroup(group)}
                      disabled={group.currentMembers >= group.maxMembers}
                    >
                      {group.currentMembers >= group.maxMembers ? 'Full' : 'Join'}
                    </CallToAction>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-8">
            <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
              <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <p className="text-gray-600 mb-4">No active circles found for your selected struggles.</p>
          </div>
        )}
        
        <CallToAction
          variant="primary"
          onClick={handleCreateGroup}
          className="w-full"
        >
          Start New Circle
        </CallToAction>
      </div>

      {/* Quick Actions */}
      <div className="bg-blue-50 rounded-lg p-4">
        <h3 className="font-semibold text-blue-900 mb-2">Need immediate support?</h3>
        <p className="text-sm text-blue-800 mb-3">
          If you're in crisis, please reach out for professional help immediately.
        </p>
        <CallToAction
          variant="secondary"
          size="sm"
          onClick={() => {
            // In a real app, this would open crisis resources
            alert('Crisis resources would be displayed here');
          }}
          className="w-full"
        >
          Crisis Resources
        </CallToAction>
      </div>
    </div>
  );
}
