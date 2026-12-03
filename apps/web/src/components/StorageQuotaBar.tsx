import React from 'react';
import { STORAGE_PLANS } from '../data/plans';
import { useAuthStore } from '../store/useAuthStore';

interface StorageQuotaBarProps {
  onOpenUpgrade: () => void;
}

/**
 * Visualizes student storage quota consumption against FREE or PRO plan limits.
 */
export const StorageQuotaBar: React.FC<StorageQuotaBarProps> = ({ onOpenUpgrade }) => {
  const plan = useAuthStore((state) => state.plan);
  const usedStorageMb = useAuthStore((state) => state.usedStorageMb);
  const activePlan = STORAGE_PLANS[plan];
  const percentage = Math.min(100, Math.round((usedStorageMb / activePlan.limitMb) * 100));

  return (
    <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2">
      <div className="flex items-center justify-between text-xs">
        <span className="font-bold text-centralis-navy">
          Storage Quota ({activePlan.label})
        </span>
        <span className="font-semibold text-slate-600">
          {usedStorageMb} MB / {activePlan.limitMb} MB ({percentage}%)
        </span>
      </div>
      <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
        <div
          className={`h-full transition-all ${percentage >= 85 ? 'bg-red-500' : 'bg-centralis-blue'}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
      {plan === 'FREE' && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={onOpenUpgrade}
            className="text-xs font-semibold text-centralis-blue hover:underline"
          >
            Upgrade to PRO (2 GB)
          </button>
        </div>
      )}
    </div>
  );
};
