import React from 'react';

export type IndexingStatus = 'PENDING' | 'INDEXING' | 'INDEXED' | 'FAILED';

export interface DocumentItem {
  id: string;
  title: string;
  courseCode: string;
  career: string;
  mode: 'PERSONAL' | 'FACULTY';
  pageCount: number;
  fileSizeMb: number;
  indexingStatus: IndexingStatus;
  uploadedAt: string;
  fileUrl: string;
}

interface DocumentCardProps {
  doc: DocumentItem;
  isSelected: boolean;
  onSelect: (doc: DocumentItem) => void;
}

const statusStyles: Record<IndexingStatus, string> = {
  INDEXED: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  INDEXING: 'bg-amber-100 text-amber-800 border-amber-200',
  PENDING: 'bg-slate-100 text-slate-700 border-slate-200',
  FAILED: 'bg-red-100 text-red-800 border-red-200'
};

/**
 * Displays a single academic PDF card with destructured props and no children.
 */
export const DocumentCard: React.FC<DocumentCardProps> = ({
  doc,
  isSelected,
  onSelect
}) => {
  const { title, courseCode, career, pageCount, fileSizeMb, indexingStatus } = doc;

  return (
    <button
      type="button"
      onClick={() => onSelect(doc)}
      className={`w-full text-left p-4 rounded-xl border transition ${
        isSelected
          ? 'border-centralis-blue bg-blue-50/60 ring-2 ring-blue-200'
          : 'border-slate-200 bg-white hover:border-slate-300'
      }`}
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <span className="text-xs font-bold text-centralis-blue">{courseCode}</span>
        <span
          className={`text-[11px] font-semibold px-2 py-0.5 rounded-full border ${statusStyles[indexingStatus]}`}
        >
          {indexingStatus}
        </span>
      </div>
      <h3 className="text-sm font-bold text-centralis-navy mb-1">{title}</h3>
      <p className="text-xs text-slate-500">
        {career} &middot; {pageCount} pages &middot; {fileSizeMb} MB
      </p>
    </button>
  );
};
