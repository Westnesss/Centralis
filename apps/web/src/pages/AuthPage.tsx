import React from 'react';
import { ValidationPoc } from '../poc/ValidationPoc';

/**
 * Institutional authentication page enforcing @uce.edu.ec domain boundaries.
 */
export const AuthPage: React.FC = () => {
  return (
    <div className="py-12 px-4">
      <ValidationPoc />
    </div>
  );
};
