import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { OwnerProfile } from '../types';

interface OwnerContextType {
  isOwnerMode: boolean;
  ownerEmail: string;
  isAuthModalOpen: boolean;
  isVaultOpen: boolean;
  openAuthModal: () => void;
  closeAuthModal: () => void;
  openVault: () => void;
  closeVault: () => void;
  verifyPasskey: (key: string) => boolean;
  logoutOwner: () => void;
  profile: OwnerProfile | null;
}

const STORAGE_KEY = 'knocks_executive_owner_session';
const VALID_PASSKEYS = ['7777', 'KNOCKS2026', 'GTamayo36@gmail.com', 'gtamayo36@gmail.com'];
const OWNER_EMAIL = 'GTamayo36@gmail.com';

const OwnerContext = createContext<OwnerContextType | undefined>(undefined);

export const OwnerProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isOwnerMode, setIsOwnerMode] = useState<boolean>(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);
  const [isVaultOpen, setIsVaultOpen] = useState<boolean>(false);
  const [profile, setProfile] = useState<OwnerProfile | null>(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed && parsed.isOwner) {
          setIsOwnerMode(true);
          setProfile(parsed);
        }
      }
    } catch (_) {}
  }, []);

  const verifyPasskey = (passkey: string): boolean => {
    const trimmed = passkey.trim();
    if (VALID_PASSKEYS.includes(trimmed)) {
      const newProfile: OwnerProfile = {
        email: OWNER_EMAIL,
        isOwner: true,
        role: 'SOVEREIGN EXECUTIVE OWNER',
        licenseKey: 'KNOCKS-ENT-777-2026-SOVEREIGN',
        hardwareKey: 'VORTEX-7-HW-ALPHA-01',
        unlockedAt: new Date().toISOString(),
      };
      setIsOwnerMode(true);
      setProfile(newProfile);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(newProfile));
      } catch (_) {}
      setIsAuthModalOpen(false);
      setIsVaultOpen(true);
      return true;
    }
    return false;
  };

  const logoutOwner = () => {
    setIsOwnerMode(false);
    setProfile(null);
    setIsVaultOpen(false);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (_) {}
  };

  return (
    <OwnerContext.Provider
      value={{
        isOwnerMode,
        ownerEmail: OWNER_EMAIL,
        isAuthModalOpen,
        isVaultOpen,
        openAuthModal: () => setIsAuthModalOpen(true),
        closeAuthModal: () => setIsAuthModalOpen(false),
        openVault: () => setIsVaultOpen(true),
        closeVault: () => setIsVaultOpen(false),
        verifyPasskey,
        logoutOwner,
        profile,
      }}
    >
      {children}
    </OwnerContext.Provider>
  );
};

export const useOwner = (): OwnerContextType => {
  const context = useContext(OwnerContext);
  if (!context) {
    throw new Error('useOwner must be used within an OwnerProvider');
  }
  return context;
};
