import React from 'react';
import { X, Check, Shield } from 'lucide-react';
import { SubscriptionTierId } from '../types';
import { SUBSCRIPTION_TIERS } from '../utils/tierConfig';

interface SubscriptionTierModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentTier: SubscriptionTierId;
  onSelectTier: (tier: SubscriptionTierId) => void;
}

export const SubscriptionTierModal: React.FC<SubscriptionTierModalProps> = ({
  isOpen,
  onClose,
  currentTier,
  onSelectTier,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
      <div className="relative w-full max-w-2xl bg-[#0D1017] border-2 border-[#FFD700] rounded-xl shadow-[0_0_50px_rgba(255,215,0,0.3)] overflow-hidden font-sans">
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#222736] bg-[#141824]">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded bg-[#FFD700]/15 border border-[#FFD700] flex items-center justify-center text-[#FFD700]">
              <Shield className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-white font-mono">
                CINEMA FX SUBSCRIPTION &amp; ENCLAVE TIERS
              </h2>
              <p className="text-[10px] text-[#00F5D4] font-mono">
                Hollywood Motion Pictures Hardware Acceleration
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-[#8E99A8] hover:text-white rounded hover:bg-[#1E2434] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {Object.values(SUBSCRIPTION_TIERS).map((tier) => {
            const isSelected = currentTier === tier.id;
            return (
              <div
                key={tier.id}
                onClick={() => onSelectTier(tier.id)}
                className={`p-4 bg-[#141722] border rounded-lg transition-all cursor-pointer space-y-3 ${
                  isSelected
                    ? 'border-[#FFD700] bg-[#1A1F2E] shadow-[0_0_15px_rgba(255,215,0,0.2)]'
                    : 'border-[#222736] hover:border-[#8E99A8]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className="text-xs font-mono font-bold px-2 py-0.5 rounded border"
                    style={{ borderColor: tier.color, color: tier.color }}
                  >
                    {tier.badge}
                  </span>
                  {isSelected && <Check className="w-4 h-4 text-[#FFD700]" />}
                </div>
                <h3 className="font-bold text-white text-sm font-mono">{tier.name}</h3>
                <p className="text-xs text-[#8E99A8]">{tier.description}</p>
                <ul className="space-y-1 text-[11px] text-[#C5D0E0] pt-1">
                  {tier.features.map((feat, i) => (
                    <li key={i} className="flex items-center gap-1.5">
                      <span className="w-1 h-1 rounded-full bg-[#00F5D4]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
