import { z } from 'zod';

const BYTES_PER_MB = 1024 * 1024;

const titleField = z.string().trim().min(3, 'Document title must be at least 3 characters.');

const courseCodeField = z
  .string()
  .trim()
  .regex(/^[A-Z]{3}-\d{3}$/, 'Use course code format like ISW-702.');

/**
 * Legacy schema (typed file name and size). Kept for existing imports.
 * @param maxFileSizeMb Maximum allowed single file size in megabytes.
 */
export function createUploadSchema(maxFileSizeMb: number) {
  return z.object({
    title: titleField,
    courseCode: courseCodeField,
    fileName: z
      .string()
      .trim()
      .toLowerCase()
      .refine((name) => name.endsWith('.pdf'), {
        message: 'Only .pdf files are supported.'
      }),
    fileSizeMb: z
      .number({ message: 'Enter a valid file size in MB.' })
      .positive('File size must be greater than 0 MB.')
      .max(maxFileSizeMb, `Single file cannot exceed ${maxFileSizeMb} MB on your plan.`)
  });
}

/**
 * Schema for the real upload form: validates the selected PDF file itself.
 * A FileList coming from an <input type="file"> is reduced to its first File.
 */
export function createPdfUploadSchema(maxFileSizeMb: number) {
  const pdfFile = z.preprocess(
    (value) => (value instanceof FileList ? value[0] : value),
    z
      .instanceof(File, { message: 'Select a PDF file.' })
      .refine((file) => file.name.toLowerCase().endsWith('.pdf'), {
        message: 'Only .pdf files are supported.'
      })
      .refine((file) => file.size > 0, { message: 'The file is empty.' })
      .refine((file) => file.size <= maxFileSizeMb * BYTES_PER_MB, {
        message: `Single file cannot exceed ${maxFileSizeMb} MB on your plan.`
      })
  );
  return z.object({ title: titleField, courseCode: courseCodeField, file: pdfFile });
}

export type UploadFormData = z.infer<ReturnType<typeof createUploadSchema>>;
export type PdfUploadFormData = z.infer<ReturnType<typeof createPdfUploadSchema>>;
