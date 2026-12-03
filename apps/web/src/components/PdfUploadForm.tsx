import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { STORAGE_PLANS } from '../data/plans';
import { createUploadSchema, UploadFormData } from '../data/uploadSchema';
import { useAuthStore } from '../store/useAuthStore';
import { FormField } from '../poc/FormField';

interface PdfUploadFormProps {
  onQuotaExceeded: (reason: string) => void;
  onSuccess: (title: string) => void;
}

/**
 * Validates PDF metadata and file size via Zod inside a Figma-styled dropzone.
 */
export const PdfUploadForm: React.FC<PdfUploadFormProps> = ({
  onQuotaExceeded,
  onSuccess
}) => {
  const plan = useAuthStore((state) => state.plan);
  const usedStorageMb = useAuthStore((state) => state.usedStorageMb);
  const addUsedStorage = useAuthStore((state) => state.addUsedStorage);
  const activePlan = STORAGE_PLANS[plan];

  const { register, handleSubmit, reset, formState: { errors, isValid } } = useForm<UploadFormData>({
    resolver: zodResolver(createUploadSchema(activePlan.maxFileSizeMb)),
    mode: 'onTouched',
    defaultValues: { title: '', courseCode: 'ISW-702', fileName: '', fileSizeMb: 5 }
  });

  const onSubmit = (data: UploadFormData) => {
    if (usedStorageMb + data.fileSizeMb > activePlan.limitMb) {
      onQuotaExceeded(`Uploading ${data.fileSizeMb} MB exceeds your ${activePlan.limitMb} MB ${plan} quota.`);
      return;
    }
    addUsedStorage(data.fileSizeMb);
    onSuccess(data.title);
    reset();
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="p-4 border-2 border-dashed border-stone rounded-xl bg-amberBrand/5 space-y-3"
    >
      <h3 className="text-sm font-semibold text-textMain">Upload Academic PDF</h3>
      <div className="grid gap-3 sm:grid-cols-2">
        <FormField id="uploadTitle" label="Document Title" error={errors.title} required>
          {(props) => <input {...props} placeholder="Software Architecture Notes" {...register('title')} />}
        </FormField>
        <FormField id="uploadCourse" label="Course Code" error={errors.courseCode} required>
          {(props) => <input {...props} placeholder="ISW-702" {...register('courseCode')} />}
        </FormField>
        <FormField id="uploadFile" label="PDF File Name" error={errors.fileName} required>
          {(props) => <input {...props} placeholder="notes.pdf" {...register('fileName')} />}
        </FormField>
        <FormField id="uploadSize" label="Size (MB)" error={errors.fileSizeMb} required>
          {(props) => <input {...props} type="number" step="0.1" {...register('fileSizeMb', { valueAsNumber: true })} />}
        </FormField>
      </div>
      <button
        type="submit"
        disabled={!isValid}
        className="px-4 py-2 rounded-lg bg-terracotta hover:bg-terracottaDark text-white text-xs font-semibold disabled:bg-stone disabled:text-muted transition"
      >
        Upload PDF
      </button>
    </form>
  );
};
