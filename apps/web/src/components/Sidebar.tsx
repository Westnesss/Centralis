import React from 'react';
import { useUiStore } from '../store/useUiStore';

/**
 * Desktop/Web persistent left sidebar matching Figma WEB-02 & ESCRITORIO-01
 * with warm terracotta active pill (#FBF2EE / #B4502A).
 */
export const Sidebar: React.FC = () => {
  const mode = useUiStore((state) => state.repositoryMode);
  const setMode = useUiStore((state) => state.setRepositoryMode);
  const setActiveView = useUiStore((state) => state.setActiveView);

  return (
    <aside className="hidden md:flex flex-col justify-between w-60 bg-white border border-stone rounded-xl p-4 h-fit">
      <div>
        <h2 className="text-xs font-semibold uppercase tracking-wider text-muted mb-3">
          Library
        </h2>
        <nav className="flex flex-col gap-1.5">
          {(['PERSONAL', 'FACULTY'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setMode(tab)}
              className={`text-left px-3 py-2 rounded-lg text-sm font-medium transition ${
                mode === tab
                  ? 'bg-terracottaSoft text-terracotta font-semibold'
                  : 'text-textMain hover:bg-paper'
              }`}
            >
              {tab === 'PERSONAL' ? 'Personal PDFs' : 'Faculty Library'}
            </button>
          ))}
        </nav>
      </div>

      <button
        type="button"
        onClick={() => setActiveView('landing')}
        className="mt-6 text-left px-3 py-2 rounded-lg text-xs font-medium text-muted hover:bg-paper"
      >
        &larr; Back to Overview
      </button>
    </aside>
  );
};
