import React from 'react';
import { STORAGE_PLANS } from '../data/plans';
import { useAuthStore } from '../store/useAuthStore';

interface StorageUpgradeModalProps {
  isOpen: boolean;
  onClose: () => void;
  reason?: string;
}

/**
 * Simulated PayPal / Stripe sandbox checkout modal triggered when storage
 * quota is exceeded on the FREE tier.
 */
export const StorageUpgradeModal: React.FC<StorageUpgradeModalProps> = ({
  isOpen,
  onClose,
  reason
}) => {
  const upgradeToPro = useAuthStore((state) => state.upgradeToPro);

  if (!isOpen) {
    return null;
  }

  const handleCheckout = () => {
    upgradeToPro();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl max-w-md w-full p-6 shadow-xl space-y-4">
        <h2 className="text-lg font-bold text-centralis-navy">Upgrade to Pro Scholar</h2>
        <p className="text-xs text-slate-600">
          {reason || 'Your upload exceeds the FREE plan storage limit.'}
        </p>
        <div className="p-3 rounded-lg bg-blue-50 border border-blue-200 text-xs space-y-1">
          <p className="font-bold text-centralis-blue">
            {STORAGE_PLANS.PRO.label} — ${STORAGE_PLANS.PRO.priceUsd}/month
          </p>
          <p className="text-slate-700">
            Includes {STORAGE_PLANS.PRO.limitMb} MB total storage and up to{' '}
            {STORAGE_PLANS.PRO.maxFileSizeMb} MB per PDF.
          </p>
        </div>
        <div className="flex gap-2 pt-2">
          <button
            type="button"
            onClick={handleCheckout}
            className="flex-1 py-2 px-4 rounded-md bg-centralis-blue text-white text-xs font-semibold hover:bg-blue-700"
          >
            Pay with PayPal / Stripe Sandbox
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-md border border-slate-300 text-xs text-slate-700"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};
