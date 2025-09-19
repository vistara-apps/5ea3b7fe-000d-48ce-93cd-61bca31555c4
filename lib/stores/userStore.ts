'use client';

import { create } from 'zustand';
import { User, ViewState, Group, GroupSession } from '../types';

interface UserStore {
  user: User | null;
  currentView: ViewState;
  currentGroup: Group | null;
  currentSession: GroupSession | null;
  isLoading: boolean;
  error: string | null;
  
  // Actions
  setUser: (user: User | null) => void;
  setCurrentView: (view: ViewState) => void;
  setCurrentGroup: (group: Group | null) => void;
  setCurrentSession: (session: GroupSession | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  
  // User actions
  updateUserStruggles: (struggles: string[]) => void;
  joinGroup: (groupId: string) => void;
  leaveGroup: (groupId: string) => void;
  
  // Persistence
  saveUserToStorage: () => void;
  loadUserFromStorage: (fid: string) => User | null;
}

export const useUserStore = create<UserStore>((set, get) => ({
  user: null,
  currentView: 'onboarding',
  currentGroup: null,
  currentSession: null,
  isLoading: false,
  error: null,

  setUser: (user) => set({ user }),
  setCurrentView: (view) => set({ currentView: view }),
  setCurrentGroup: (group) => set({ currentGroup: group }),
  setCurrentSession: (session) => set({ currentSession: session }),
  setLoading: (loading) => set({ isLoading: loading }),
  setError: (error) => set({ error }),

  updateUserStruggles: (struggles) => {
    const { user } = get();
    if (user) {
      const updatedUser = { ...user, selectedStruggles: struggles };
      set({ user: updatedUser });
      get().saveUserToStorage();
    }
  },

  joinGroup: (groupId) => {
    const { user } = get();
    if (user) {
      const updatedUser = {
        ...user,
        groupMembership: [...(user.groupMembership || []), groupId]
      };
      set({ user: updatedUser });
      get().saveUserToStorage();
    }
  },

  leaveGroup: (groupId) => {
    const { user } = get();
    if (user) {
      const updatedUser = {
        ...user,
        groupMembership: (user.groupMembership || []).filter(id => id !== groupId)
      };
      set({ user: updatedUser });
      get().saveUserToStorage();
    }
  },

  saveUserToStorage: () => {
    const { user } = get();
    if (user) {
      localStorage.setItem(`carecircle_user_${user.userId}`, JSON.stringify(user));
    }
  },

  loadUserFromStorage: (fid) => {
    try {
      const stored = localStorage.getItem(`carecircle_user_${fid}`);
      return stored ? JSON.parse(stored) : null;
    } catch (error) {
      console.error('Error loading user from storage:', error);
      return null;
    }
  },
}));
