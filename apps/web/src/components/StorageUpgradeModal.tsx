import React, { useState } from 'react';
import { STORAGE_PLANS } from '../data/plans';
import { useAuthStore } from '../store/useAuthStore';

interface StorageUpgradeModalProps {
  isOpen: boolean;
  onClose: () => void;
  reason?: string;
}

/**
 * Simulated PayPal / Stripe sandbox checkout modal matching Figma PAGO-WEB-01
 * with selectable payment method radio cards and Terracotta CTA.
 */
export const StorageUpgradeModal: React.FC<StorageUpgradeModalProps> = ({
  isOpen,
  onClose,
  reason
}) => {
  const upgradeToPro = useAuthStore((state) => state.upgradeToPro);
  const [method, setMethod] = useState<'card' | 'paypal'>('card');

  if (!isOpen) {
    return null;
  }

  const handleCheckout = () => {
    upgradeToPro();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-ink/70 flex items-center justify-center p-4">
      <div className="bg-paper rounded-xl border border-stone max-w-md w-full p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-stone pb-3">
          <h2 className="text-base font-semibold text-textMain">Secure Checkout</h2>
          <button type="button" onClick={onClose} className="text-sm text-muted hover:text-textMain">
            &#10005;
          </button>
        </div>
        <p className="text-xs text-muted">
          {reason || 'Your upload exceeds the FREE plan storage limit.'}
        </p>
        <div className="space-y-2">
          {([
            { id: 'card', label: 'Credit or Debit Card (Stripe Sandbox)' },
            { id: 'paypal', label: 'PayPal Sandbox Account' }
          ] as const).map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setMethod(opt.id)}
              className={`w-full text-left p-3 rounded-lg border text-xs font-semibold transition ${
                method === opt.id
                  ? 'bg-terracottaSoft border-terracotta text-terracotta'
                  : 'bg-white border-stone text-textMain'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
        <div className="p-3 rounded-lg bg-white border border-stone text-xs flex justify-between">
          <span className="font-medium text-textMain">{STORAGE_PLANS.PRO.label} (2 GB)</span>
          <span className="font-bold text-textMain">${STORAGE_PLANS.PRO.priceUsd}/mo</span>
        </div>
        <button
          type="button"
          onClick={handleCheckout}
          className="w-full py-2.5 px-4 rounded-lg bg-terracotta hover:bg-terracottaDark text-white text-xs font-semibold transition"
        >
          Pay ${STORAGE_PLANS.PRO.priceUsd} (Simulated)
        </button>
      </div>
    </div>
  );
};
