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
  INDEXED: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  INDEXING: 'bg-amberBrand/15 text-amber-800 border-amberBrand/40',
  PENDING: 'bg-paper text-muted border-stone',
  FAILED: 'bg-red-50 text-red-700 border-red-200'
};

/**
 * Displays a single academic PDF card matching Figma WEB-02 / MÓVIL-02
 * using destructured props and zero children.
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
          ? 'border-terracotta bg-terracottaSoft ring-1 ring-terracotta'
          : 'border-stone bg-white hover:border-terracotta/50'
      }`}
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <span className="text-xs font-semibold text-terracotta">{courseCode}</span>
        <span
          className={`text-[11px] font-semibold px-2 py-0.5 rounded-full border ${statusStyles[indexingStatus]}`}
        >
          {indexingStatus}
        </span>
      </div>
      <h3 className="text-sm font-semibold text-textMain mb-1">{title}</h3>
      <p className="text-xs text-muted">
        {career} &middot; {pageCount} pages &middot; {fileSizeMb} MB
      </p>
    </button>
  );
};
