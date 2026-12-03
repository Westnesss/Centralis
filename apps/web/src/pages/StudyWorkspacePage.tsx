import React, { useState } from 'react';
import { Sidebar } from '../components/Sidebar';
import { DocumentList } from '../components/DocumentList';
import { DocumentItem } from '../components/DocumentCard';
import { StorageQuotaBar } from '../components/StorageQuotaBar';
import { StorageUpgradeModal } from '../components/StorageUpgradeModal';
import { PdfUploadForm } from '../components/PdfUploadForm';
import { useUiStore } from '../store/useUiStore';

/**
 * Main authenticated study workspace hosting sidebar, quota bar,
 * DocumentList, PDF upload validation, and simulated upgrade modal.
 */
export const StudyWorkspacePage: React.FC = () => {
  const mode = useUiStore((state) => state.repositoryMode);
  const [selectedDoc, setSelectedDoc] = useState<DocumentItem | null>(null);
  const [upgradeOpen, setUpgradeOpen] = useState(false);
  const [upgradeReason, setUpgradeReason] = useState<string | undefined>();
  const [uploadBanner, setUploadBanner] = useState<string | null>(null);

  const handleQuotaExceeded = (reason: string) => {
    setUpgradeReason(reason);
    setUpgradeOpen(true);
  };

  return (
    <div className="max-w-6xl mx-auto py-8 px-6 flex flex-col md:flex-row gap-6">
      <Sidebar />
      <section className="flex-1 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <h1 className="text-xl font-bold text-centralis-navy">
          {mode === 'PERSONAL' ? 'Personal Study Repository' : 'Faculty Academic Library'}
        </h1>
        <StorageQuotaBar onOpenUpgrade={() => setUpgradeOpen(true)} />
        <DocumentList
          selectedDocId={selectedDoc?.id ?? null}
          onSelectDocument={setSelectedDoc}
          onRequestUpload={() => setUploadBanner('Use the upload form below to add a PDF.')}
        />
        <PdfUploadForm
          onQuotaExceeded={handleQuotaExceeded}
          onSuccess={(title) => setUploadBanner(`Uploaded "${title}" successfully.`)}
        />
        {uploadBanner && <p className="text-xs font-medium text-emerald-700">{uploadBanner}</p>}
        {selectedDoc && (
          <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 text-xs">
            <p className="font-bold text-centralis-navy">Active Document: {selectedDoc.title}</p>
            <p className="text-slate-600 mt-1">
              Course: {selectedDoc.courseCode} &middot; Status: {selectedDoc.indexingStatus}
            </p>
          </div>
        )}
      </section>
      <StorageUpgradeModal
        isOpen={upgradeOpen}
        onClose={() => setUpgradeOpen(false)}
        reason={upgradeReason}
      />
    </div>
  );
};
