import { create } from 'zustand';

export type RepositoryMode = 'PERSONAL' | 'FACULTY';
export type AppView = 'landing' | 'auth' | 'workspace';

interface UiState {
  activeView: AppView;
  repositoryMode: RepositoryMode;
  sidebarOpen: boolean;
  setActiveView: (view: AppView) => void;
  setRepositoryMode: (mode: RepositoryMode) => void;
  toggleSidebar: () => void;
}

/**
 * Global UI navigation and workspace mode store.
 * Replaces react-router-dom and keeps root App.tsx completely stateless.
 */
export const useUiStore = create<UiState>((set) => ({
  activeView: 'landing',
  repositoryMode: 'PERSONAL',
  sidebarOpen: true,
  setActiveView: (activeView) => set({ activeView }),
  setRepositoryMode: (repositoryMode) => set({ repositoryMode }),
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen }))
}));
