import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { loginSchema, LoginFormData } from '../data/authSchema';
import { useAuthStore } from '../store/useAuthStore';
import { useUiStore } from '../store/useUiStore';
import { FormField } from '../poc/FormField';

/**
 * Institutional login form enforcing @uce.edu.ec email validation via Zod.
 */
export const LoginForm: React.FC = () => {
  const setAuth = useAuthStore((state) => state.setAuth);
  const setActiveView = useUiStore((state) => state.setActiveView);

  const { register, handleSubmit, formState: { errors, isValid, isSubmitting } } =
    useForm<LoginFormData>({
      resolver: zodResolver(loginSchema),
      mode: 'onTouched',
      defaultValues: { email: '', password: '' }
    });

  const onSubmit = (data: LoginFormData) => {
    setAuth(
      {
        id: 'usr-uce-01',
        fullName: data.email.split('@')[0],
        email: data.email,
        role: 'STUDENT'
      },
      'mock-jwt-token'
    );
    setActiveView('workspace');
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <FormField id="loginEmail" label="Institutional Email" error={errors.email} required>
        {(props) => <input {...props} type="email" placeholder="name@uce.edu.ec" {...register('email')} />}
      </FormField>
      <FormField id="loginPassword" label="Password" error={errors.password} required>
        {(props) => <input {...props} type="password" placeholder="********" {...register('password')} />}
      </FormField>
      <button
        type="submit"
        disabled={!isValid || isSubmitting}
        className="w-full py-2.5 px-4 rounded-lg bg-terracotta hover:bg-terracottaDark text-white text-sm font-semibold disabled:bg-stone disabled:text-muted transition"
      >
        Sign In
      </button>
    </form>
  );
};
