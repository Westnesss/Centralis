import React from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { getDocumentsByMode, filterDocumentsByCourse } from '../data/documents';
import { filterSchema, FilterFormData } from '../data/filterSchema';
import { useUiStore } from '../store/useUiStore';
import { DocumentCard, DocumentItem } from './DocumentCard';

interface DocumentListProps {
  isLoading?: boolean;
  selectedDocId?: string | null;
  onSelectDocument: (doc: DocumentItem) => void;
  onRequestUpload: () => void;
}

/**
 * Renders filtered academic documents using .map() with stable doc.id keys,
 * skeleton loading, empty-state CTA, and Personal/Faculty mode tabs.
 */
export const DocumentList: React.FC<DocumentListProps> = ({
  isLoading = false,
  selectedDocId = null,
  onSelectDocument,
  onRequestUpload
}) => {
  const mode = useUiStore((state) => state.repositoryMode);
  const setMode = useUiStore((state) => state.setRepositoryMode);
  const { register, control, formState: { errors } } = useForm<FilterFormData>({
    resolver: zodResolver(filterSchema),
    mode: 'onChange',
    defaultValues: { query: '' }
  });

  const query = useWatch({ control, name: 'query' }) || '';
  const modeDocs = getDocumentsByMode(mode);
  const filteredDocs = errors.query ? modeDocs : filterDocumentsByCourse(modeDocs, query);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex rounded-lg bg-slate-100 p-1 text-xs">
          {(['PERSONAL', 'FACULTY'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setMode(tab)}
              className={`px-3 py-1.5 rounded-md font-semibold ${
                mode === tab ? 'bg-white shadow text-centralis-blue' : 'text-slate-600'
              }`}
            >
              {tab === 'PERSONAL' ? 'Personal' : 'Faculty'}
            </button>
          ))}
        </div>
        <input
          type="text"
          aria-invalid={!!errors.query}
          placeholder="Filter by course or title..."
          className="px-3 py-1.5 text-xs border border-slate-300 rounded-md w-full sm:w-56"
          {...register('query')}
        />
      </div>
      {errors.query && <p role="alert" className="text-xs text-red-600">{errors.query.message}</p>}
      {isLoading ? (
        <div className="grid gap-3 sm:grid-cols-2">
          {[1, 2].map((id) => (
            <div key={id} className="h-24 rounded-xl bg-slate-200 animate-pulse" />
          ))}
        </div>
      ) : filteredDocs.length === 0 ? (
        <div className="text-center py-8 border border-dashed border-slate-300 rounded-xl">
          <p className="text-sm text-slate-600 mb-3">No documents match your filter criteria.</p>
          <button
            type="button"
            onClick={onRequestUpload}
            className="px-4 py-2 text-xs font-semibold rounded-md bg-centralis-blue text-white"
          >
            Upload PDF Document
          </button>
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          {filteredDocs.map((doc: DocumentItem) => (
            <DocumentCard
              key={doc.id}
              doc={doc}
              isSelected={doc.id === selectedDocId}
              onSelect={onSelectDocument}
            />
          ))}
        </div>
      )}
    </div>
  );
};
