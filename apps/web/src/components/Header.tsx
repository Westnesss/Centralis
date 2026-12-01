import React from 'react';
import { useAuthStore } from '../store/useAuthStore';
import { useUiStore } from '../store/useUiStore';

/**
 * Top navigation header displaying institutional badge, repository mode selector,
 * and authentication action button.
 */
export const Header: React.FC = () => {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const activeView = useUiStore((state) => state.activeView);
  const mode = useUiStore((state) => state.repositoryMode);
  const setActiveView = useUiStore((state) => state.setActiveView);
  const setMode = useUiStore((state) => state.setRepositoryMode);

  return (
    <header className="bg-centralis-navy text-white border-b border-slate-700 px-6 py-3">
      <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => setActiveView('landing')}
          className="flex items-center gap-2 text-left"
        >
          <span className="text-lg font-extrabold tracking-tight text-white">CENTRALIS</span>
          <span className="text-xs font-semibold px-2 py-0.5 rounded bg-centralis-blue text-white">
            @uce.edu.ec
          </span>
        </button>

        <div className="flex items-center gap-3">
          <div className="inline-flex rounded-md bg-slate-800 p-0.5 text-xs">
            <button
              type="button"
              onClick={() => setMode('PERSONAL')}
              className={`px-3 py-1 rounded ${mode === 'PERSONAL' ? 'bg-centralis-blue text-white font-semibold' : 'text-slate-300'}`}
            >
              Personal Mode
            </button>
            <button
              type="button"
              onClick={() => setMode('FACULTY')}
              className={`px-3 py-1 rounded ${mode === 'FACULTY' ? 'bg-centralis-blue text-white font-semibold' : 'text-slate-300'}`}
            >
              Faculty Mode
            </button>
          </div>

          {user ? (
            <button
              type="button"
              onClick={logout}
              className="text-xs px-3 py-1.5 rounded bg-slate-700 hover:bg-slate-600"
            >
              Sign Out ({user.email})
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setActiveView(activeView === 'auth' ? 'landing' : 'auth')}
              className="text-xs font-semibold px-3 py-1.5 rounded bg-centralis-gold text-centralis-navy hover:opacity-90"
            >
              {activeView === 'auth' ? 'Back Home' : 'Sign In'}
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
