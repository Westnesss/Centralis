import React from 'react';
import { useUiStore } from '../store/useUiStore';

/**
 * Landing hero section introducing the Centralis Academic RAG Study Assistant.
 */
export const Hero: React.FC = () => {
  const setActiveView = useUiStore((state) => state.setActiveView);

  return (
    <section className="bg-gradient-to-br from-centralis-navy to-slate-800 text-white py-14 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <span className="inline-block text-xs font-semibold uppercase tracking-widest text-centralis-gold mb-3">
          Faculty of Engineering and Applied Sciences — UCE
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
          Study Smarter with Institutional RAG &amp; Verified PDF Citations
        </h1>
        <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto mb-6">
          Upload personal study guides or query official FICA syllabi and textbooks
          with exact page references, isolated securely for the @uce.edu.ec community.
        </p>
        <div className="flex justify-center gap-3">
          <button
            type="button"
            onClick={() => setActiveView('workspace')}
            className="px-5 py-2.5 rounded-md bg-centralis-blue hover:bg-blue-700 text-sm font-semibold text-white transition"
          >
            Open Study Workspace
          </button>
          <button
            type="button"
            onClick={() => setActiveView('auth')}
            className="px-5 py-2.5 rounded-md border border-slate-500 hover:bg-slate-700 text-sm font-semibold text-white transition"
          >
            Institutional Access
          </button>
        </div>
      </div>
    </section>
  );
};
