import React, { useState } from 'react';
import { LoginForm } from '../components/LoginForm';
import { RegisterForm } from '../components/RegisterForm';

/**
 * Institutional authentication page with Login and Register tabs.
 */
export const AuthPage: React.FC = () => {
  const [tab, setTab] = useState<'login' | 'register'>('login');

  return (
    <div className="py-12 px-4">
      <div className="max-w-md mx-auto bg-white p-6 rounded-xl shadow-md border border-slate-200">
        <div className="flex border-b border-slate-200 mb-5">
          {(['login', 'register'] as const).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setTab(item)}
              className={`flex-1 pb-2.5 text-sm font-semibold border-b-2 transition ${
                tab === item
                  ? 'border-centralis-blue text-centralis-blue'
                  : 'border-transparent text-slate-500'
              }`}
            >
              {item === 'login' ? 'Institutional Login' : 'Register (@uce.edu.ec)'}
            </button>
          ))}
        </div>

        {tab === 'login' ? <LoginForm /> : <RegisterForm />}
      </div>
    </div>
  );
};
