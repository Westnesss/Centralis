import React, { useState } from 'react';
import { Sidebar } from '../components/Sidebar';
import { DocumentList } from '../components/DocumentList';
import { DocumentItem } from '../components/DocumentCard';
import { StorageQuotaBar } from '../components/StorageQuotaBar';
import { StorageUpgradeModal } from '../components/StorageUpgradeModal';
import { PdfUploadForm } from '../components/PdfUploadForm';
import { useUiStore } from '../store/useUiStore';

/**
 * Main authenticated study workspace matching Figma WEB-02 & ESCRITORIO-01
 * with Paper background, Stone borders, and Terracotta active highlights.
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
    <div className="max-w-6xl mx-auto py-8 px-4 sm:px-6 flex flex-col md:flex-row gap-6">
      <Sidebar />
      <section className="flex-1 bg-white border border-stone rounded-xl p-6 space-y-5">
        <div>
          <h1 className="text-xl font-semibold text-textMain">
            {mode === 'PERSONAL' ? 'Library' : 'Faculty Repository'}
          </h1>
          <p className="text-xs text-muted">
            Your uploaded PDFs, ready to study with grounded AI citations.
          </p>
        </div>
        <StorageQuotaBar onOpenUpgrade={() => setUpgradeOpen(true)} />
        <DocumentList
          selectedDocId={selectedDoc?.id ?? null}
          onSelectDocument={setSelectedDoc}
          onRequestUpload={() => setUploadBanner('Use the upload dropzone below to add a PDF.')}
        />
        <PdfUploadForm
          onQuotaExceeded={handleQuotaExceeded}
          onSuccess={(title) => setUploadBanner(`Uploaded "${title}" successfully.`)}
        />
        {uploadBanner && <p className="text-xs font-medium text-emerald-700">{uploadBanner}</p>}
        {selectedDoc && (
          <div className="p-4 rounded-xl bg-terracottaSoft border border-terracotta/30 text-xs">
            <p className="font-semibold text-terracotta">Continue studying: {selectedDoc.title}</p>
            <p className="text-textMain mt-1">
              {selectedDoc.courseCode} &middot; {selectedDoc.pageCount} pages &middot; Status:{' '}
              {selectedDoc.indexingStatus}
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
