import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { registerSchema, RegisterFormData } from '../data/authSchema';
import { institutionalCareers } from '../poc/validationSchema';
import { useAuthStore } from '../store/useAuthStore';
import { useUiStore } from '../store/useUiStore';
import { FormField } from '../poc/FormField';

/**
 * Institutional registration form enforcing @uce.edu.ec email domain via Zod.
 */
export const RegisterForm: React.FC = () => {
  const setAuth = useAuthStore((state) => state.setAuth);
  const setActiveView = useUiStore((state) => state.setActiveView);

  const { register, handleSubmit, formState: { errors, isValid, isSubmitting } } =
    useForm<RegisterFormData>({
      resolver: zodResolver(registerSchema),
      mode: 'onTouched',
      defaultValues: { fullName: '', email: '', password: '', career: '' }
    });

  const onSubmit = (data: RegisterFormData) => {
    setAuth(
      { id: 'usr-uce-02', fullName: data.fullName, email: data.email, role: 'STUDENT' },
      'mock-jwt-token'
    );
    setActiveView('workspace');
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <FormField id="regName" label="Full Name" error={errors.fullName} required>
        {(props) => <input {...props} placeholder="Bryan Flores" {...register('fullName')} />}
      </FormField>
      <FormField id="regEmail" label="Institutional Email" error={errors.email} required>
        {(props) => <input {...props} type="email" placeholder="bjflores@uce.edu.ec" {...register('email')} />}
      </FormField>
      <FormField id="regCareer" label="Academic Career" error={errors.career} required>
        {(props) => (
          <select {...props} {...register('career')}>
            <option value="">-- Select Degree --</option>
            {institutionalCareers.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        )}
      </FormField>
      <FormField id="regPassword" label="Password" error={errors.password} required>
        {(props) => <input {...props} type="password" placeholder="********" {...register('password')} />}
      </FormField>
      <button
        type="submit"
        disabled={!isValid || isSubmitting}
        className="w-full py-2.5 px-4 rounded-lg bg-terracotta hover:bg-terracottaDark text-white text-sm font-semibold disabled:bg-stone disabled:text-muted transition"
      >
        Create Account
      </button>
    </form>
  );
};
