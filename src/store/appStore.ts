import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { User, Organization, AppState } from '@/types';

interface AppStore extends AppState {
  // Actions
  setUser: (user: User | null) => void;
  setOrganization: (organization: Organization | null) => void;
  setTheme: (theme: 'light' | 'dark' | 'auto') => void;
  setOnlineStatus: (isOnline: boolean) => void;
  setSyncStatus: (syncStatus: Partial<AppState['syncStatus']>) => void;
  logout: () => void;
}

export const useAppStore = create<AppStore>()(
  persist(
    (set, get) => ({
      // Initial state
      user: null,
      organization: null,
      isOnline: true,
      syncStatus: {
        lastSync: new Date(),
        pendingChanges: 0,
        isOnline: true,
        isSyncing: false,
      },
      theme: 'auto',

      // Actions
      setUser: (user) => set({ user }),
      
      setOrganization: (organization) => set({ organization }),
      
      setTheme: (theme) => set({ theme }),
      
      setOnlineStatus: (isOnline) => set({ 
        isOnline,
        syncStatus: {
          ...get().syncStatus,
          isOnline,
        }
      }),
      
      setSyncStatus: (syncStatus) => set((state) => ({
        syncStatus: {
          ...state.syncStatus,
          ...syncStatus,
        }
      })),
      
      logout: () => set({
        user: null,
        organization: null,
        syncStatus: {
          lastSync: new Date(),
          pendingChanges: 0,
          isOnline: true,
          isSyncing: false,
        },
      }),
    }),
    {
      name: 'app-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        user: state.user,
        organization: state.organization,
        theme: state.theme,
      }),
    }
  )
);

