import React, { useState } from 'react';
import { CentralisLogo } from '../components/CentralisLogo';
import { LoginForm } from '../components/LoginForm';
import { RegisterForm } from '../components/RegisterForm';

/**
 * Institutional authentication page matching Figma WEB-01:
 * Dark Ink (#1F2A36) left hero panel + Paper (#F7F5F0) right auth form.
 */
export const AuthPage: React.FC = () => {
  const [tab, setTab] = useState<'login' | 'register'>('login');

  return (
    <div className="min-h-[calc(100vh-120px)] grid lg:grid-cols-2">
      <section className="hidden lg:flex flex-col justify-between bg-ink text-paper p-12">
        <CentralisLogo lightText />
        <div className="space-y-4 max-w-md">
          <h1 className="text-3xl font-semibold leading-tight">
            Study better with your own documents.
          </h1>
          <p className="text-sm text-slate-300">
            Upload academic PDFs, ask questions, and get answers backed by exact citations.
          </p>
          <ul className="space-y-2 text-xs text-slate-200 pt-2">
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amberBrand" /> Upload academic PDFs
            </li>
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amberBrand" /> Ask your AI study assistant
            </li>
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amberBrand" /> Practice with generated quizzes
            </li>
          </ul>
        </div>
        <p className="text-xs text-slate-400">FICA — Universidad Central del Ecuador</p>
      </section>

      <section className="flex items-center justify-center bg-paper p-6 sm:p-12">
        <div className="w-full max-w-md bg-white p-7 rounded-xl border border-stone">
          <div className="flex border-b border-stone mb-5">
            {(['login', 'register'] as const).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setTab(item)}
                className={`flex-1 pb-2.5 text-sm font-semibold border-b-2 transition ${
                  tab === item
                    ? 'border-terracotta text-terracotta'
                    : 'border-transparent text-muted'
                }`}
              >
                {item === 'login' ? 'Sign In' : 'Create Account'}
              </button>
            ))}
          </div>
          {tab === 'login' ? <LoginForm /> : <RegisterForm />}
        </div>
      </section>
    </div>
  );
};
