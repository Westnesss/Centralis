import React, { useState } from 'react';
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
 * Renders filtered academic documents in a 3-column grid (WEB-02) using
 * .map() with stable doc.id keys, course filter, skeleton, and empty state.
 */
export const DocumentList: React.FC<DocumentListProps> = ({
  isLoading = false,
  selectedDocId = null,
  onSelectDocument,
  onRequestUpload
}) => {
  const mode = useUiStore((state) => state.repositoryMode);
  const setMode = useUiStore((state) => state.setRepositoryMode);
  const [courseFilter, setCourseFilter] = useState('ALL');
  const { register, control, formState: { errors } } = useForm<FilterFormData>({
    resolver: zodResolver(filterSchema),
    mode: 'onChange',
    defaultValues: { query: '' }
  });

  const query = useWatch({ control, name: 'query' }) || '';
  const modeDocs = getDocumentsByMode(mode);
  const byCourse = courseFilter === 'ALL'
    ? modeDocs
    : modeDocs.filter((d: DocumentItem) => d.courseCode === courseFilter);
  const filteredDocs = errors.query ? byCourse : filterDocumentsByCourse(byCourse, query);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <input
          type="text"
          aria-invalid={!!errors.query}
          placeholder="Search documents..."
          className="px-3.5 py-2 text-xs bg-white border border-stone rounded-lg flex-1 min-w-[180px] focus:outline-none focus:border-terracotta"
          {...register('query')}
        />
        <select
          value={courseFilter}
          onChange={(e) => setCourseFilter(e.target.value)}
          className="px-3 py-2 text-xs bg-white border border-stone rounded-lg text-textMain focus:outline-none"
        >
          <option value="ALL">All courses</option>
          <option value="ISW-701">ISW-701</option>
          <option value="ISW-702">ISW-702</option>
          <option value="ISW-703">ISW-703</option>
        </select>
        <div className="inline-flex rounded-lg bg-white border border-stone p-0.5 text-xs">
          {(['PERSONAL', 'FACULTY'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setMode(tab)}
              className={`px-3 py-1.5 rounded-md font-semibold ${
                mode === tab ? 'bg-terracottaSoft text-terracotta' : 'text-muted'
              }`}
            >
              {tab === 'PERSONAL' ? 'Personal' : 'Faculty'}
            </button>
          ))}
        </div>
      </div>
      {errors.query && <p role="alert" className="text-xs text-red-600">{errors.query.message}</p>}
      {isLoading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((id) => <div key={id} className="h-28 rounded-xl bg-stone/40 animate-pulse" />)}
        </div>
      ) : filteredDocs.length === 0 ? (
        <div className="text-center py-10 border border-dashed border-stone rounded-xl bg-white">
          <p className="text-sm text-muted mb-3">No documents match your filter criteria.</p>
          <button type="button" onClick={onRequestUpload} className="px-4 py-2 text-xs font-semibold rounded-lg bg-terracotta text-white">
            Upload PDF
          </button>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredDocs.map((doc: DocumentItem) => (
            <DocumentCard key={doc.id} doc={doc} isSelected={doc.id === selectedDocId} onSelect={onSelectDocument} />
          ))}
        </div>
      )}
    </div>
  );
};
