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
 * skeleton loading, empty-state CTA, and Personal/Faculty tabs.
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
        <div className="inline-flex rounded-lg bg-paper border border-stone p-1 text-xs">
          {(['PERSONAL', 'FACULTY'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setMode(tab)}
              className={`px-3 py-1.5 rounded-md font-semibold transition ${
                mode === tab ? 'bg-white shadow-sm text-terracotta' : 'text-muted'
              }`}
            >
              {tab === 'PERSONAL' ? 'Personal' : 'Faculty'}
            </button>
          ))}
        </div>
        <input
          type="text"
          aria-invalid={!!errors.query}
          placeholder="Search documents..."
          className="px-3 py-1.5 text-xs bg-white border border-stone rounded-lg w-full sm:w-60 focus:outline-none focus:border-terracotta"
          {...register('query')}
        />
      </div>
      {errors.query && <p role="alert" className="text-xs text-red-600">{errors.query.message}</p>}
      {isLoading ? (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((id) => (
            <div key={id} className="h-24 rounded-xl bg-stone/40 animate-pulse" />
          ))}
        </div>
      ) : filteredDocs.length === 0 ? (
        <div className="text-center py-8 border border-dashed border-stone rounded-xl bg-paper/60">
          <p className="text-sm text-muted mb-3">No documents match your filter criteria.</p>
          <button
            type="button"
            onClick={onRequestUpload}
            className="px-4 py-2 text-xs font-semibold rounded-lg bg-terracotta text-white hover:bg-terracottaDark"
          >
            Upload PDF
          </button>
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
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
