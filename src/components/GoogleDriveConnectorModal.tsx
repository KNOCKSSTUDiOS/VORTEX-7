import React, { useState } from 'react';
import { HardDrive, X, Cloud, Check, Upload, RefreshCw, FolderSync } from 'lucide-react';

interface GoogleDriveConnectorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onImportToTimeline?: (clip: any) => void;
  onLoadToSourceMonitor?: (title: any) => void;
  onExecuteCommand?: (cmd: string) => void;
}

export const GoogleDriveConnectorModal: React.FC<GoogleDriveConnectorModalProps> = ({
  isOpen,
  onClose,
  onImportToTimeline,
  onLoadToSourceMonitor,
  onExecuteCommand,
}) => {
  const [isConnected, setIsConnected] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);

  if (!isOpen) return null;

  const handleConnect = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
      setIsConnected(true);
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
      <div className="relative w-full max-w-lg bg-[#0E1119] border-2 border-[#00F5D4] rounded-lg shadow-[0_0_50px_rgba(0,245,212,0.25)] overflow-hidden font-sans">
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#222736] bg-[#141824]">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded bg-[#00F5D4]/15 border border-[#00F5D4] flex items-center justify-center text-[#00F5D4]">
              <FolderSync className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-white font-mono">GOOGLE DRIVE ASSET CONNECTOR</h2>
              <p className="text-[10px] text-[#00F5D4] font-mono">Workspace Cloud Asset Sync</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-[#8E99A8] hover:text-white rounded hover:bg-[#1E2434] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-4 text-xs font-mono">
          <div className="p-4 bg-[#141722] border border-[#222736] rounded space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[#8E99A8]">CONNECTION STATUS:</span>
              <span className={`font-bold ${isConnected ? 'text-[#00F5D4]' : 'text-[#FFD700]'}`}>
                {isConnected ? 'SYNCED & LINKED' : 'READY TO PAIR'}
              </span>
            </div>
            <p className="text-[11px] text-[#C5D0E0] leading-relaxed">
              Link your Hollywood Motion Pictures Google Drive root to ingest video reels, audio stems, and 3D geometry seamlessly into the KNOCKSSTUDiOS timeline.
            </p>
          </div>

          <div className="space-y-2">
            <button
              onClick={handleConnect}
              disabled={isSyncing}
              className="w-full py-2.5 bg-[#00F5D4] hover:bg-[#00D4B8] text-black font-black uppercase tracking-wider rounded transition-all cursor-pointer flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(0,245,212,0.3)] disabled:opacity-50"
            >
              {isSyncing ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>SYNCING WITH DRIVE...</span>
                </>
              ) : isConnected ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>DRIVE CONNECTED (REFRESH ASSETS)</span>
                </>
              ) : (
                <>
                  <Cloud className="w-4 h-4" />
                  <span>CONNECT GOOGLE DRIVE FOLDER</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
