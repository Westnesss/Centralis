import { z } from 'zod';

/**
 * Creates a Zod schema validating PDF file type and maximum allowed file size.
 * @param maxFileSizeMb Maximum allowed single file size in megabytes.
 * @returns Zod object schema for PDF upload forms.
 */
export function createUploadSchema(maxFileSizeMb: number) {
  return z.object({
    title: z.string().trim().min(3, 'Document title must be at least 3 characters.'),
    courseCode: z
      .string()
      .trim()
      .regex(/^[A-Z]{3}-\d{3}$/, 'Use course code format like ISW-702.'),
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

export type UploadFormData = z.infer<ReturnType<typeof createUploadSchema>>;
