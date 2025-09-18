import { create } from 'zustand';
import { SearchFilters, PendingChange } from '@/types';

interface InventoryStore {
  // Search and filters
  searchFilters: SearchFilters;
  
  // Pending changes for offline sync
  pendingChanges: PendingChange[];
  
  // Actions
  setSearchFilters: (filters: Partial<SearchFilters>) => void;
  clearSearchFilters: () => void;
  addPendingChange: (change: PendingChange) => void;
  removePendingChange: (id: string) => void;
  clearPendingChanges: () => void;
}

export const useInventoryStore = create<InventoryStore>((set, get) => ({
  // Initial state
  searchFilters: {
    query: '',
    categoryId: undefined,
    tags: [],
    lowStock: false,
    location: undefined,
    isActive: true,
  },
  
  pendingChanges: [],

  // Actions
  setSearchFilters: (filters) => set((state) => ({
    searchFilters: {
      ...state.searchFilters,
      ...filters,
    }
  })),

  clearSearchFilters: () => set({
    searchFilters: {
      query: '',
      categoryId: undefined,
      tags: [],
      lowStock: false,
      location: undefined,
      isActive: true,
    }
  }),

  addPendingChange: (change) => set((state) => ({
    pendingChanges: [...state.pendingChanges, change]
  })),

  removePendingChange: (id) => set((state) => ({
    pendingChanges: state.pendingChanges.filter(change => change.id !== id)
  })),

  clearPendingChanges: () => set({
    pendingChanges: []
  }),
}));

