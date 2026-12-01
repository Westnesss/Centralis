import React from 'react';
import { Sidebar } from '../components/Sidebar';
import { useUiStore } from '../store/useUiStore';

/**
 * Main authenticated study workspace shell hosting repository sidebar and document area.
 */
export const StudyWorkspacePage: React.FC = () => {
  const mode = useUiStore((state) => state.repositoryMode);

  return (
    <div className="max-w-6xl mx-auto py-8 px-6 flex flex-col md:flex-row gap-6">
      <Sidebar />
      <section className="flex-1 bg-white border border-slate-200 rounded-xl p-6">
        <h1 className="text-xl font-bold text-centralis-navy mb-2">
          {mode === 'PERSONAL' ? 'Personal Study Repository' : 'Faculty Academic Library'}
        </h1>
        <p className="text-sm text-slate-600">
          Select an academic PDF document to inspect citations and launch the RAG assistant.
        </p>
      </section>
    </div>
  );
};
