import React from 'react';
import { ValidationPoc } from './poc/ValidationPoc';

export const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-100 flex flex-col justify-center py-10 px-4 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center mb-6">
        <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Centralis UI/UX Architecture</h1>
        <p className="mt-1 text-sm text-slate-600">Sprint 2 Proofs of Concept — Bryan Flores (BF)</p>
      </div>

      <ValidationPoc />
    </div>
  );
};
