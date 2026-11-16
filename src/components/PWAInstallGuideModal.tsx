import React from 'react';
import { Smartphone, Monitor, Apple, CheckCircle2, X, Download, ShieldCheck, Sparkles } from 'lucide-react';

interface PWAInstallGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAttemptInstall: () => void;
  isInstallable: boolean;
}

export const PWAInstallGuideModal: React.FC<PWAInstallGuideModalProps> = ({
  isOpen,
  onClose,
  onAttemptInstall,
  isInstallable,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
      <div className="relative w-full max-w-xl bg-[#0E1118] border-2 border-[#FFD700]/70 rounded-lg shadow-[0_0_50px_rgba(255,215,0,0.25)] overflow-hidden font-sans">
        {/* Top Header Bar */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#222736] bg-[#141824]">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-md bg-[#FFD700]/15 border border-[#FFD700]/50 flex items-center justify-center text-[#FFD700]">
              <Download className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-[#F5FFFA] tracking-wide font-mono">
                INSTALL KNOCKSSTUDiOS™ © APP
              </h2>
              <p className="text-[11px] text-[#00F5D4] font-mono">
                Direct Native Standalone Playback · Phone &amp; Desktop
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-[#8E99A8] hover:text-white rounded-md hover:bg-[#1E2434] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-5 space-y-4 max-h-[75vh] overflow-y-auto">
          {/* Quick Direct Trigger */}
          {isInstallable && (
            <div className="p-3.5 bg-[#00F5D4]/10 border border-[#00F5D4]/50 rounded-md flex items-center justify-between">
              <div className="flex items-center space-x-2 text-[#00F5D4] text-xs font-mono">
                <Sparkles className="w-4 h-4 shrink-0" />
                <span>Instant 1-Tap Browser Prompt is Ready:</span>
              </div>
              <button
                onClick={onAttemptInstall}
                className="px-4 py-2 bg-[#00F5D4] hover:bg-[#00D4B8] text-black font-black text-xs font-mono uppercase tracking-wider rounded shadow-[0_0_15px_rgba(0,245,212,0.4)] transition-all cursor-pointer"
              >
                PROMPT NOW
              </button>
            </div>
          )}

          {/* Android Chrome Instructions */}
          <div className="p-4 bg-[#141722] border border-[#262B3A] rounded-lg">
            <div className="flex items-center space-x-2 text-[#FFD700] mb-2 font-mono text-sm font-bold">
              <Smartphone className="w-4 h-4" />
              <span>ANDROID (GOOGLE CHROME)</span>
            </div>
            <div className="space-y-2 text-xs text-[#C5D0E0]">
              <div className="flex items-start space-x-2">
                <span className="w-5 h-5 rounded-full bg-[#FFD700]/20 text-[#FFD700] flex items-center justify-center shrink-0 font-bold font-mono text-[10px]">1</span>
                <p>Tap the <strong className="text-white">Three Dots menu (⋮)</strong> in Chrome’s top-right corner.</p>
              </div>
              <div className="flex items-start space-x-2">
                <span className="w-5 h-5 rounded-full bg-[#FFD700]/20 text-[#FFD700] flex items-center justify-center shrink-0 font-bold font-mono text-[10px]">2</span>
                <p>Tap <strong className="text-[#00F5D4]">"Install app"</strong> (or <strong className="text-[#00F5D4]">"Add to Home screen"</strong>).</p>
              </div>
              <div className="flex items-start space-x-2">
                <span className="w-5 h-5 rounded-full bg-[#FFD700]/20 text-[#FFD700] flex items-center justify-center shrink-0 font-bold font-mono text-[10px]">3</span>
                <p>Tap <strong className="text-[#FFD700]">Install</strong>. KNOCKSSTUDiOS will be added to your home screen with its sovereign Vortex 7 icon and full offline capability.</p>
              </div>
            </div>
          </div>

          {/* Desktop Chrome / Edge Instructions */}
          <div className="p-4 bg-[#141722] border border-[#262B3A] rounded-lg">
            <div className="flex items-center space-x-2 text-[#00F5D4] mb-2 font-mono text-sm font-bold">
              <Monitor className="w-4 h-4" />
              <span>DESKTOP (CHROME / EDGE / BRAVE)</span>
            </div>
            <div className="space-y-2 text-xs text-[#C5D0E0]">
              <div className="flex items-start space-x-2">
                <span className="w-5 h-5 rounded-full bg-[#00F5D4]/20 text-[#00F5D4] flex items-center justify-center shrink-0 font-bold font-mono text-[10px]">1</span>
                <p>Look at the right side of your browser URL bar for the <strong className="text-white">Install Icon (⊕ or screen with down arrow)</strong>.</p>
              </div>
              <div className="flex items-start space-x-2">
                <span className="w-5 h-5 rounded-full bg-[#00F5D4]/20 text-[#00F5D4] flex items-center justify-center shrink-0 font-bold font-mono text-[10px]">2</span>
                <p>Alternatively, click <strong className="text-white">⋮ menu &gt; Save and share &gt; Install KNOCKSSTUDiOS</strong>.</p>
              </div>
            </div>
          </div>

          {/* iOS Safari Instructions */}
          <div className="p-4 bg-[#141722] border border-[#262B3A] rounded-lg">
            <div className="flex items-center space-x-2 text-[#E0FFFF] mb-2 font-mono text-sm font-bold">
              <Apple className="w-4 h-4" />
              <span>APPLE IOS (IPHONE &amp; IPAD SAFARI)</span>
            </div>
            <div className="space-y-2 text-xs text-[#C5D0E0]">
              <div className="flex items-start space-x-2">
                <span className="w-5 h-5 rounded-full bg-[#E0FFFF]/20 text-[#E0FFFF] flex items-center justify-center shrink-0 font-bold font-mono text-[10px]">1</span>
                <p>Tap the <strong className="text-white">Share</strong> button (box with upward arrow) at the bottom toolbar.</p>
              </div>
              <div className="flex items-start space-x-2">
                <span className="w-5 h-5 rounded-full bg-[#E0FFFF]/20 text-[#E0FFFF] flex items-center justify-center shrink-0 font-bold font-mono text-[10px]">2</span>
                <p>Scroll down and tap <strong className="text-[#00F5D4]">"Add to Home Screen"</strong>.</p>
              </div>
            </div>
          </div>

          {/* Privacy & Enterprise Security Notice */}
          <div className="p-3 bg-[#0A0D14] border border-[#1E2330] rounded flex items-center space-x-2 text-[11px] text-[#8E99A8] font-mono">
            <ShieldCheck className="w-4 h-4 text-[#FFD700] shrink-0" />
            <span>Standalone PWA installs directly without Google Play Store or APK restrictions. No third-party tracking.</span>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-5 py-3.5 border-t border-[#222736] bg-[#141824] flex items-center justify-between">
          <span className="text-[10px] text-[#6E7B91] font-mono">KNOCKSSTUDiOS™ PWA ENGINE V2.4</span>
          <button
            onClick={onClose}
            className="px-5 py-2 bg-[#252B3B] hover:bg-[#32394E] text-white text-xs font-mono font-bold rounded transition-colors"
          >
            GOT IT
          </button>
        </div>
      </div>
    </div>
  );
};
