import React, { useState } from 'react';
import {
  ShieldCheck,
  Download,
  Usb,
  Database,
  Layers,
  Key,
  Smartphone,
  Monitor,
  Copy,
  Check,
  X,
  ExternalLink,
  Sparkles,
  Lock,
} from 'lucide-react';
import { useOwner } from '../context/OwnerContext';
import { usePWAInstall } from '../utils/usePWAInstall';

interface OwnerExecutiveVaultModalProps {
  onOpenPlatformModal?: () => void;
  onExecuteCommand?: (cmd: string) => void;
}

export const OwnerExecutiveVaultModal: React.FC<OwnerExecutiveVaultModalProps> = ({
  onOpenPlatformModal,
  onExecuteCommand,
}) => {
  const { isVaultOpen, closeVault, ownerEmail, logoutOwner, profile } = useOwner();
  const { isInstalled, install, openGuide, isInstallable } = usePWAInstall();
  const [activeTab, setActiveTab] = useState<'downloads' | 'workstation' | 'cloud_db' | 'license'>('downloads');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  if (!isVaultOpen) return null;

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(id);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleDownloadMasterIcon = (size: number) => {
    const link = document.createElement('a');
    link.href = size === 192 ? '/pwa-192x192.png' : '/pwa-512x512.png';
    link.download = `Vortex7_Master_${size}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDownloadSvgMaster = () => {
    const link = document.createElement('a');
    link.href = '/icon.svg';
    link.download = 'Vortex7_Master_Vector.svg';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
      <div className="relative w-full max-w-4xl bg-[#0D1017] border-2 border-[#FFD700] rounded-xl shadow-[0_0_60px_rgba(255,215,0,0.3)] overflow-hidden flex flex-col max-h-[85vh] font-sans">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#222736] bg-[#141824]">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-lg bg-[#FFD700]/15 border border-[#FFD700] flex items-center justify-center text-[#FFD700] shadow-[0_0_15px_rgba(255,215,0,0.3)]">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h2 className="text-base font-bold text-white font-mono tracking-wider">
                  KNOCKSSTUDiOS™ EXECUTIVE OWNER VAULT
                </h2>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-[#FFD700]/20 text-[#FFD700] border border-[#FFD700]/40">
                  PRO ENTERPRISE
                </span>
              </div>
              <p className="text-xs text-[#00F5D4] font-mono">
                Sovereign Owner: {ownerEmail} · Hardware License Active
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={logoutOwner}
              className="px-3 py-1.5 text-xs font-mono text-[#FF4D4D] hover:bg-[#FF4D4D]/10 rounded border border-[#FF4D4D]/40 transition-colors"
            >
              LOCK VAULT
            </button>
            <button
              onClick={closeVault}
              className="p-1.5 text-[#8E99A8] hover:text-white rounded-md hover:bg-[#1E2434] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-[#222736] bg-[#0A0D14] px-6">
          {[
            { id: 'downloads', label: 'DIRECT INSTALL & ASSETS', icon: Download },
            { id: 'workstation', label: 'WORKSTATION SCRIPTS', icon: Monitor },
            { id: 'cloud_db', label: 'FIREBASE CLOUD DB', icon: Database },
            { id: 'license', label: 'ENTERPRISE LICENSE', icon: Key },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center space-x-2 px-4 py-3 text-xs font-mono border-b-2 transition-all cursor-pointer ${
                  isActive
                    ? 'border-[#FFD700] text-[#FFD700] bg-[#141824]'
                    : 'border-transparent text-[#8E99A8] hover:text-white hover:bg-[#11141E]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        <div className="p-6 overflow-y-auto space-y-5 flex-1">
          {/* TAB 1: DIRECT INSTALL & ASSETS */}
          {activeTab === 'downloads' && (
            <div className="space-y-6">
              {/* Native PWA Phone & Desktop Install Block */}
              <div className="p-5 bg-[#141722] border border-[#2B3245] rounded-xl space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-lg bg-[#00F5D4]/15 border border-[#00F5D4] flex items-center justify-center text-[#00F5D4]">
                      <Smartphone className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-white font-mono">
                        NATIVE PWA APP INSTALLATION (PHONE &amp; DESKTOP)
                      </h3>
                      <p className="text-xs text-[#8E99A8]">
                        Installs standalone with full offline caching. Zero Termux or shell commands required.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {isInstalled ? (
                      <span className="px-3 py-1.5 bg-[#00F5D4]/20 border border-[#00F5D4] text-[#00F5D4] rounded text-xs font-mono font-bold flex items-center gap-1.5">
                        <Check className="w-3.5 h-3.5" /> INSTALLED NATIVE
                      </span>
                    ) : (
                      <button
                        onClick={install}
                        className="px-4 py-2 bg-[#FFD700] hover:bg-[#FFE84D] text-black font-black text-xs font-mono uppercase rounded shadow-[0_0_15px_rgba(255,215,0,0.35)] transition-all cursor-pointer flex items-center gap-1.5"
                      >
                        <Download className="w-4 h-4" /> 1-TAP INSTALL
                      </button>
                    )}
                    <button
                      onClick={openGuide}
                      className="px-3 py-2 bg-[#1A1F2D] hover:bg-[#252C3F] border border-[#2B3245] text-[#00F5D4] text-xs font-mono rounded transition-colors cursor-pointer"
                    >
                      GUIDE
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2 text-xs">
                  <div className="p-3 bg-[#0C0F17] border border-[#1E2332] rounded">
                    <span className="text-[#00F5D4] font-mono font-bold block mb-1">Android Phone</span>
                    <span className="text-[#8E99A8] text-[11px]">
                      Chrome menu (⋮) &gt; Install App. Launches full-screen like a native APK.
                    </span>
                  </div>
                  <div className="p-3 bg-[#0C0F17] border border-[#1E2332] rounded">
                    <span className="text-[#FFD700] font-mono font-bold block mb-1">Desktop Laptop</span>
                    <span className="text-[#8E99A8] text-[11px]">
                      Chrome/Edge address bar install button. Launches in dedicated borderless window.
                    </span>
                  </div>
                  <div className="p-3 bg-[#0C0F17] border border-[#1E2332] rounded">
                    <span className="text-[#E0FFFF] font-mono font-bold block mb-1">Apple iOS</span>
                    <span className="text-[#8E99A8] text-[11px]">
                      Safari Share sheet &gt; Add to Home Screen. High-res Apple touch icon ready.
                    </span>
                  </div>
                </div>
              </div>

              {/* Master High-Res Cinema Asset Downloads */}
              <div className="p-5 bg-[#141722] border border-[#2B3245] rounded-xl space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-white font-mono">
                      MASTER VORTEX 7 ASSET DOWNLOADS
                    </h3>
                    <p className="text-xs text-[#8E99A8]">
                      Direct downloads for Unity, Unreal Engine, Web, and Store publishing.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <button
                    onClick={() => handleDownloadMasterIcon(512)}
                    className="p-3 bg-[#0C0F17] border border-[#222736] hover:border-[#FFD700] rounded text-left transition-all group cursor-pointer"
                  >
                    <div className="flex items-center justify-between text-xs font-mono text-[#FFD700] mb-1">
                      <span>VORTEX7 512PX</span>
                      <Download className="w-3.5 h-3.5 group-hover:translate-y-0.5 transition-transform" />
                    </div>
                    <p className="text-[11px] text-[#8E99A8]">Master 512x512 High-Res PNG</p>
                  </button>

                  <button
                    onClick={() => handleDownloadMasterIcon(192)}
                    className="p-3 bg-[#0C0F17] border border-[#222736] hover:border-[#00F5D4] rounded text-left transition-all group cursor-pointer"
                  >
                    <div className="flex items-center justify-between text-xs font-mono text-[#00F5D4] mb-1">
                      <span>VORTEX7 192PX</span>
                      <Download className="w-3.5 h-3.5 group-hover:translate-y-0.5 transition-transform" />
                    </div>
                    <p className="text-[11px] text-[#8E99A8]">PWA &amp; Mobile Launcher PNG</p>
                  </button>

                  <button
                    onClick={handleDownloadSvgMaster}
                    className="p-3 bg-[#0C0F17] border border-[#222736] hover:border-[#E0FFFF] rounded text-left transition-all group cursor-pointer"
                  >
                    <div className="flex items-center justify-between text-xs font-mono text-[#E0FFFF] mb-1">
                      <span>VECTOR SVG MASTER</span>
                      <Download className="w-3.5 h-3.5 group-hover:translate-y-0.5 transition-transform" />
                    </div>
                    <p className="text-[11px] text-[#8E99A8]">Lossless Sovereign Cinema SVG</p>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: WORKSTATION SCRIPTS */}
          {activeTab === 'workstation' && (
            <div className="space-y-4">
              <div className="p-4 bg-[#141722] border border-[#2B3245] rounded-lg space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-[#FFD700] font-mono text-sm font-bold">
                    <Monitor className="w-4 h-4" />
                    <span>WINDOWS WORKSTATION 1-CLICK LAUNCHER (.BAT)</span>
                  </div>
                  <button
                    onClick={() =>
                      handleCopy(
                        `@echo off\nstart chrome.exe --app="https://ais-dev-qf2ysbvycsvzjyxe4bl6zx-187094173481.us-west2.run.app"\nexit`,
                        'bat'
                      )
                    }
                    className="px-2.5 py-1 bg-[#1E2332] hover:bg-[#2A3146] text-[#FFD700] text-xs font-mono rounded flex items-center gap-1 transition-colors"
                  >
                    {copiedKey === 'bat' ? <Check className="w-3 h-3 text-[#00F5D4]" /> : <Copy className="w-3 h-3" />}
                    <span>{copiedKey === 'bat' ? 'COPIED' : 'COPY'}</span>
                  </button>
                </div>
                <pre className="p-3 bg-[#090C12] border border-[#1E2332] rounded text-[11px] font-mono text-[#00F5D4] overflow-x-auto">
{`@echo off
:: KNOCKSSTUDiOS™ Standalone Executive Launcher
start chrome.exe --app="https://ais-dev-qf2ysbvycsvzjyxe4bl6zx-187094173481.us-west2.run.app"
exit`}
                </pre>
              </div>

              <div className="p-4 bg-[#141722] border border-[#2B3245] rounded-lg space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-[#00F5D4] font-mono text-sm font-bold">
                    <Usb className="w-4 h-4" />
                    <span>USB OTG FLASH DRIVE EXPORT (PHONE/PC)</span>
                  </div>
                </div>
                <p className="text-xs text-[#8E99A8]">
                  To copy to USB from Android: Open the native <strong>Files</strong> app &gt; <strong>Downloads</strong> &gt; Copy <strong>KNOCKSSTUDiOS</strong> folder directly to your mounted USB Flash Drive. No shell required!
                </p>
              </div>
            </div>
          )}

          {/* TAB 3: CLOUD DB */}
          {activeTab === 'cloud_db' && (
            <div className="space-y-4">
              <div className="p-4 bg-[#141722] border border-[#2B3245] rounded-lg space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-[#00F5D4] font-mono text-sm font-bold">
                    <Database className="w-4 h-4" />
                    <span>ACTIVE FIREBASE FIRESTORE DATABASE</span>
                  </div>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-[#00F5D4]/20 text-[#00F5D4]">
                    ONLINE &amp; SYNCED
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-3 text-xs font-mono">
                  <div className="p-2.5 bg-[#0A0D14] rounded border border-[#1E2332]">
                    <span className="text-[#8E99A8] block text-[10px]">PROJECT ID:</span>
                    <span className="text-white font-bold">ancient-wave-497923-r3</span>
                  </div>
                  <div className="p-2.5 bg-[#0A0D14] rounded border border-[#1E2332]">
                    <span className="text-[#8E99A8] block text-[10px]">DATABASE ID:</span>
                    <span className="text-[#FFD700] font-bold">ai-studio-knocksstudiosaic-e50ee0c7</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: ENTERPRISE LICENSE */}
          {activeTab === 'license' && (
            <div className="space-y-4">
              <div className="p-4 bg-[#141722] border border-[#2B3245] rounded-lg space-y-3">
                <div className="text-sm font-bold text-[#FFD700] font-mono">
                  SOVEREIGN PRO ENTERPRISE LICENSE
                </div>
                <div className="space-y-2 text-xs font-mono">
                  <div className="flex justify-between py-1.5 border-b border-[#1E2332]">
                    <span className="text-[#8E99A8]">Registered Owner:</span>
                    <span className="text-white font-bold">{ownerEmail}</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-[#1E2332]">
                    <span className="text-[#8E99A8]">License Key:</span>
                    <span className="text-[#00F5D4] font-bold">KNOCKS-ENT-777-2026-SOVEREIGN</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-[#1E2332]">
                    <span className="text-[#8E99A8]">Hardware Enclave:</span>
                    <span className="text-[#E0FFFF] font-bold">VORTEX-7-HW-ALPHA-01</span>
                  </div>
                  <div className="flex justify-between py-1.5">
                    <span className="text-[#8E99A8]">Authority:</span>
                    <span className="text-[#FFD700] font-bold">HOLLYWOOD MOTiON PiCTURES LLC</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
