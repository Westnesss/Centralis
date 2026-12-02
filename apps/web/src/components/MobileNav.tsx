import React from 'react';
import { useUiStore } from '../store/useUiStore';

/**
 * Mobile bottom navigation bar matching Figma MÓVIL-02..07.
 * Visible on small viewports (< md) for native-like Capacitor & mobile UX.
 */
export const MobileNav: React.FC = () => {
  const activeView = useUiStore((state) => state.activeView);
  const setActiveView = useUiStore((state) => state.setActiveView);

  const tabs = [
    { id: 'landing', label: 'Overview' },
    { id: 'workspace', label: 'Library' },
    { id: 'auth', label: 'Account' }
  ] as const;

  return (
    <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-stone px-3 py-2 flex justify-around">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          onClick={() => setActiveView(tab.id)}
          className={`px-4 py-1.5 rounded-full text-xs font-semibold transition ${
            activeView === tab.id
              ? 'bg-terracottaSoft text-terracotta'
              : 'text-muted'
          }`}
        >
          {tab.label}
        </button>
      ))}
    </nav>
  );
};
