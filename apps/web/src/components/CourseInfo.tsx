import React from 'react';

/**
 * Displays FICA-UCE academic scope and dual-repository capabilities.
 */
export const CourseInfo: React.FC = () => {
  return (
    <section className="max-w-6xl mx-auto py-12 px-6 grid gap-6 md:grid-cols-3">
      <article className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <h2 className="text-base font-bold text-centralis-navy mb-2">Personal Study Mode</h2>
        <p className="text-sm text-slate-600">
          Upload your own lecture slides, lab guides, and notes with strict private isolation.
        </p>
      </article>
      <article className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <h2 className="text-base font-bold text-centralis-navy mb-2">Faculty Repository</h2>
        <p className="text-sm text-slate-600">
          Browse verified ISW-701, ISW-702, and FICA syllabi curated by accredited professors.
        </p>
      </article>
      <article className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <h2 className="text-base font-bold text-centralis-navy mb-2">Zero-Trust Domain</h2>
        <p className="text-sm text-slate-600">
          Protected client-side and server-side access restricted exclusively to @uce.edu.ec users.
        </p>
      </article>
    </section>
  );
};
