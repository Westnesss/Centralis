import React from 'react';
import { useUiStore } from '../store/useUiStore';

/**
 * Workspace sidebar displaying repository mode selection and navigation links.
 */
export const Sidebar: React.FC = () => {
  const mode = useUiStore((state) => state.repositoryMode);
  const setMode = useUiStore((state) => state.setRepositoryMode);

  return (
    <aside className="w-full md:w-64 bg-white border border-slate-200 rounded-xl p-4 h-fit">
      <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
        Repositories
      </h2>
      <nav className="flex flex-col gap-2">
        <button
          type="button"
          onClick={() => setMode('PERSONAL')}
          className={`text-left px-3 py-2 rounded-lg text-sm font-medium transition ${
            mode === 'PERSONAL'
              ? 'bg-blue-50 text-centralis-blue border border-blue-200'
              : 'text-slate-700 hover:bg-slate-50'
          }`}
        >
          Personal Study PDFs
        </button>
        <button
          type="button"
          onClick={() => setMode('FACULTY')}
          className={`text-left px-3 py-2 rounded-lg text-sm font-medium transition ${
            mode === 'FACULTY'
              ? 'bg-blue-50 text-centralis-blue border border-blue-200'
              : 'text-slate-700 hover:bg-slate-50'
          }`}
        >
          Faculty Library (FICA)
        </button>
      </nav>
    </aside>
  );
};
