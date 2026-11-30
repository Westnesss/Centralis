import React from 'react';
import { FieldError } from 'react-hook-form';

interface FormFieldProps {
  id: string;
  label: string;
  error?: FieldError;
  required?: boolean;
  children: (props: {
    id: string;
    'aria-invalid': boolean;
    'aria-describedby'?: string;
    className: string;
  }) => React.ReactNode;
}

export const FormField: React.FC<FormFieldProps> = ({
  id,
  label,
  error,
  required = false,
  children
}) => {
  const errorId = `${id}-error`;
  const baseInputStyle =
    'w-full px-3 py-2 border rounded-md shadow-sm transition-colors text-sm focus:outline-none focus:ring-2';
  const stateStyle = error
    ? 'border-red-500 focus:ring-red-400 focus:border-red-500 bg-red-50/20'
    : 'border-gray-300 focus:ring-blue-500 focus:border-blue-500 bg-white';

  return (
    <div className="flex flex-col gap-1 text-left">
      <label htmlFor={id} className="text-xs font-semibold uppercase tracking-wider text-gray-700">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {children({
        id,
        'aria-invalid': !!error,
        'aria-describedby': error ? errorId : undefined,
        className: `${baseInputStyle} ${stateStyle}`
      })}
      {error && (
        <p id={errorId} role="alert" className="text-xs font-medium text-red-600 mt-0.5">
          {error.message}
        </p>
      )}
    </div>
  );
};
