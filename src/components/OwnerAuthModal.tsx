import React, { useState } from 'react';
import { Shield, Key, Lock, X, AlertCircle, CheckCircle2, Terminal } from 'lucide-react';
import { useOwner } from '../context/OwnerContext';

export const OwnerAuthModal: React.FC = () => {
  const { isAuthModalOpen, closeAuthModal, verifyPasskey, isOwnerMode, ownerEmail, logoutOwner } = useOwner();
  const [passkeyInput, setPasskeyInput] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isAuthModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!passkeyInput.trim()) {
      setErrorMsg('Please enter an executive passkey.');
      return;
    }
    const success = verifyPasskey(passkeyInput);
    if (success) {
      setIsSuccess(true);
      setErrorMsg('');
      setTimeout(() => {
        setIsSuccess(false);
        setPasskeyInput('');
      }, 800);
    } else {
      setErrorMsg('Access Denied: Invalid passkey for sovereign owner account.');
    }
  };

  const handleQuickKey = (key: string) => {
    setPasskeyInput(key);
    const success = verifyPasskey(key);
    if (success) {
      setIsSuccess(true);
      setErrorMsg('');
      setTimeout(() => {
        setIsSuccess(false);
        setPasskeyInput('');
      }, 800);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
      <div className="relative w-full max-w-md bg-[#0D1017] border-2 border-[#FFD700] rounded-lg shadow-[0_0_50px_rgba(255,215,0,0.3)] overflow-hidden font-sans">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#222736] bg-[#141824]">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-md bg-[#FFD700]/15 border border-[#FFD700]/50 flex items-center justify-center text-[#FFD700]">
              <Shield className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-[#F5FFFA] tracking-wide font-mono">
                EXECUTIVE OWNER PROFILE GATE
              </h2>
              <p className="text-[10px] text-[#00F5D4] font-mono tracking-wider">
                KNOCKSSTUDiOS™ SOVEREIGN VAULT
              </p>
            </div>
          </div>
          <button
            onClick={closeAuthModal}
            className="p-1.5 text-[#8E99A8] hover:text-white rounded-md hover:bg-[#1E2434] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 space-y-4">
          {isOwnerMode ? (
            <div className="space-y-4 text-center">
              <div className="w-12 h-12 mx-auto rounded-full bg-[#00F5D4]/15 border border-[#00F5D4] flex items-center justify-center text-[#00F5D4]">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white font-mono">OWNER SESSION ACTIVE</h3>
                <p className="text-xs text-[#00F5D4] font-mono mt-1">{ownerEmail}</p>
                <p className="text-[11px] text-[#8E99A8] mt-2">
                  All executive workstation tools, downloads, and cloud databases are unlocked.
                </p>
              </div>
              <div className="pt-2 flex gap-2">
                <button
                  onClick={closeAuthModal}
                  className="flex-1 py-2 bg-[#FFD700] hover:bg-[#FFE84D] text-black font-black text-xs font-mono uppercase rounded transition-colors"
                >
                  ENTER VAULT
                </button>
                <button
                  onClick={logoutOwner}
                  className="px-4 py-2 bg-[#252B3B] hover:bg-[#32394E] text-[#FF4D4D] text-xs font-mono rounded transition-colors"
                >
                  LOCK
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="p-3 bg-[#141722] border border-[#222736] rounded text-xs space-y-1">
                <div className="text-[#8E99A8] font-mono">Registered Sovereign Owner:</div>
                <div className="text-[#FFD700] font-mono font-bold">{ownerEmail}</div>
                <div className="text-[11px] text-[#A0AEC0] pt-1">
                  Public visitors have standard view mode. Enter sovereign passkey to reveal personal downloads and workstation controls.
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-[#8E99A8] mb-1.5">
                  ENTER EXECUTIVE PASSKEY:
                </label>
                <div className="relative">
                  <Key className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#8E99A8]" />
                  <input
                    type="password"
                    value={passkeyInput}
                    onChange={(e) => setPasskeyInput(e.target.value)}
                    placeholder="Enter 7777 or passkey"
                    className="w-full pl-9 pr-3 py-2.5 bg-[#090C12] border border-[#2B3245] focus:border-[#FFD700] text-white rounded text-xs font-mono outline-none tracking-widest placeholder:text-[#4A5568]"
                    autoFocus
                  />
                </div>
              </div>

              {/* Quick Owner Shortcuts */}
              <div className="space-y-1.5">
                <div className="text-[10px] text-[#6E7B91] font-mono uppercase">Quick Owner Passkeys:</div>
                <div className="flex flex-wrap gap-1.5">
                  {['7777', 'KNOCKS2026', 'GTamayo36@gmail.com'].map((pk) => (
                    <button
                      key={pk}
                      type="button"
                      onClick={() => handleQuickKey(pk)}
                      className="px-2 py-1 bg-[#171B26] hover:bg-[#222838] border border-[#2B3245] hover:border-[#FFD700] text-[#00F5D4] text-[10px] font-mono rounded transition-colors"
                    >
                      {pk}
                    </button>
                  ))}
                </div>
              </div>

              {errorMsg && (
                <div className="flex items-center space-x-1.5 text-xs text-[#FF4D4D] font-mono">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {isSuccess && (
                <div className="flex items-center space-x-1.5 text-xs text-[#00F5D4] font-mono">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Passkey Verified. Welcome Owner.</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full py-2.5 bg-[#FFD700] hover:bg-[#FFE84D] text-black font-black text-xs font-mono uppercase tracking-wider rounded shadow-[0_0_20px_rgba(255,215,0,0.35)] transition-all cursor-pointer"
              >
                UNLOCK PRO ENTERPRISE VAULT
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
