import React from 'react';
import { useAuthStore } from '../store/useAuthStore';
import { useUiStore } from '../store/useUiStore';
import { CentralisLogo } from './CentralisLogo';

/**
 * Top navigation header matching Figma WEB-02 / MÓVIL-02:
 * Centralis brand mark, @uce.edu.ec badge, Personal/Faculty toggle, and CTA.
 */
export const Header: React.FC = () => {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const activeView = useUiStore((state) => state.activeView);
  const mode = useUiStore((state) => state.repositoryMode);
  const setActiveView = useUiStore((state) => state.setActiveView);
  const setMode = useUiStore((state) => state.setRepositoryMode);

  return (
    <header className="bg-white border-b border-stone px-4 sm:px-6 py-3">
      <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setActiveView('landing')}
          className="flex items-center gap-2.5 text-left"
        >
          <CentralisLogo />
          <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-terracottaSoft text-terracotta border border-terracotta/25">
            @uce.edu.ec
          </span>
        </button>

        <div className="flex items-center gap-2.5">
          <div className="inline-flex rounded-lg bg-paper border border-stone p-0.5 text-xs">
            {(['PERSONAL', 'FACULTY'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setMode(tab)}
                className={`px-3 py-1 rounded-md font-medium transition ${
                  mode === tab ? 'bg-white text-terracotta font-semibold shadow-sm' : 'text-muted'
                }`}
              >
                {tab === 'PERSONAL' ? 'Personal' : 'Faculty'}
              </button>
            ))}
          </div>

          {user ? (
            <button
              type="button"
              onClick={logout}
              className="text-xs font-medium px-3 py-1.5 rounded-lg border border-stone text-textMain hover:bg-paper"
            >
              Sign Out ({user.email.split('@')[0]})
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setActiveView(activeView === 'auth' ? 'landing' : 'auth')}
              className="text-xs font-semibold px-3.5 py-1.5 rounded-lg bg-terracotta text-white hover:bg-terracottaDark transition"
            >
              {activeView === 'auth' ? 'Back Home' : 'Sign In'}
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
