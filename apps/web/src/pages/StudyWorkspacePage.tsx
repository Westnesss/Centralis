import React, { useState } from 'react';
import { Sidebar } from '../components/Sidebar';
import { DocumentList } from '../components/DocumentList';
import { DocumentItem } from '../components/DocumentCard';
import { useUiStore } from '../store/useUiStore';

/**
 * Main authenticated study workspace shell hosting repository sidebar,
 * dynamic DocumentList, and selected document preview pane.
 */
export const StudyWorkspacePage: React.FC = () => {
  const mode = useUiStore((state) => state.repositoryMode);
  const [selectedDoc, setSelectedDoc] = useState<DocumentItem | null>(null);
  const [uploadNotice, setUploadNotice] = useState(false);

  return (
    <div className="max-w-6xl mx-auto py-8 px-6 flex flex-col md:flex-row gap-6">
      <Sidebar />
      <section className="flex-1 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div>
          <h1 className="text-xl font-bold text-centralis-navy mb-1">
            {mode === 'PERSONAL' ? 'Personal Study Repository' : 'Faculty Academic Library'}
          </h1>
          <p className="text-xs text-slate-500">
            Select an indexed PDF to inspect metadata and launch the RAG assistant.
          </p>
        </div>

        <DocumentList
          selectedDocId={selectedDoc?.id ?? null}
          onSelectDocument={setSelectedDoc}
          onRequestUpload={() => setUploadNotice(true)}
        />

        {uploadNotice && (
          <p className="text-xs text-centralis-blue font-medium">
            PDF Upload modal will open here in CENT-42.
          </p>
        )}

        {selectedDoc && (
          <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 text-xs">
            <p className="font-bold text-centralis-navy">Active Document: {selectedDoc.title}</p>
            <p className="text-slate-600 mt-1">
              Course: {selectedDoc.courseCode} &middot; Status: {selectedDoc.indexingStatus}
            </p>
          </div>
        )}
      </section>
    </div>
  );
};
