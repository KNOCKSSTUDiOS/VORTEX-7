import React from 'react';
import { X, Terminal as TerminalIcon, ShieldCheck } from 'lucide-react';
import { TelemetryState } from '../types';

interface TerminalConsoleModalProps {
  isOpen: boolean;
  onClose: () => void;
  telemetry: TelemetryState;
}

export const TerminalConsoleModal: React.FC<TerminalConsoleModalProps> = ({
  isOpen,
  onClose,
  telemetry,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
      <div className="relative w-full max-w-2xl bg-[#090C12] border-2 border-[#00F5D4] rounded-lg shadow-[0_0_50px_rgba(0,245,212,0.25)] overflow-hidden font-mono text-xs">
        <div className="flex items-center justify-between px-4 py-3 border-b border-[#1E2332] bg-[#121622]">
          <div className="flex items-center space-x-2 text-[#00F5D4]">
            <TerminalIcon className="w-4 h-4" />
            <span className="font-bold">KNOCKSSTUDiOS™ // SOVEREIGN ENGINE TELEMETRY</span>
          </div>
          <button
            onClick={onClose}
            className="text-[#8E99A8] hover:text-white p-1 rounded hover:bg-[#1C2233]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 space-y-2 text-[#C5D0E0] bg-[#07080D] max-h-80 overflow-y-auto">
          <p className="text-[#00F5D4]">[SYS_INIT] Sovereign Cinema FX Engine Initialized.</p>
          <p className="text-[#FFD700]">[AUTH] Pro Enterprise Owner Enclave: GTamayo36@gmail.com</p>
          <p>[PWA_ENGINE] Manifest loaded with scope: '/', display: 'standalone'.</p>
          <p>[PWA_CACHE] Service Worker registered with resilient cache strategy.</p>
          <p>[ROUTER] Smart Routing Engine: {telemetry.smartRouterActive ? 'ONLINE' : 'STANDBY'}</p>
          <p>[TEMPEST] Tempest Node State: {telemetry.tempestNodeSynced ? 'SYNCED' : 'INIT'}</p>
          <p>[INFINITY] Core Optimization: {telemetry.infinityCoreOptimized ? 'OPTIMIZED' : 'LOCAL'}</p>
          <p>[RUST_WASM] Zero-Copy Memory Safe Ops: {telemetry.rustZeroCopyOps} active transfers.</p>
          <p>[LATENCY] WASM Compute Latency: {telemetry.wasmLatencyMs.toFixed(2)} ms.</p>
          <p className="text-[#00F5D4]">[READY] Cinema Suite operational on all platforms.</p>
        </div>
      </div>
    </div>
  );
};
