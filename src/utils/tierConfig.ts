import { SubscriptionTierId } from '../types';

export interface TierConfig {
  id: SubscriptionTierId;
  name: string;
  badge: string;
  description: string;
  color: string;
  features: string[];
  cryptoSignature?: string;
  price?: string;
  renderLimits?: string;
}

export const SUBSCRIPTION_TIERS: Record<SubscriptionTierId, TierConfig> = {
  starter: {
    id: 'starter',
    name: 'Standard Indie',
    badge: 'INDIE 1080P',
    description: 'Basic NLE cutting, local export, stereo audio preview.',
    color: '#00F5D4', // Cinema Cyan
    features: ['1080p 60fps Playback', 'Stereo 48kHz Output', 'Standard FX Matrix'],
  },
  creator: {
    id: 'creator',
    name: 'Cinema Creator',
    badge: 'CREATOR 4K',
    description: '4K ProRes editing, HDR grading, multi-track audio visualizer.',
    color: '#8B5CF6', // Electric Violet
    features: ['4K DCI Timeline', 'Dolby 5.1 Spatial Audio', '3D Viewport Shaders'],
  },
  studio: {
    id: 'studio',
    name: 'Hollywood Studio FX',
    badge: 'STUDIO 8K RAW',
    description: '8K RED/ARRI RAW, real-time node grading, WebAssembly zero-copy acceleration.',
    color: '#E0FFFF', // High-Tech Platinum
    features: ['8K RAW Dual Pipeline', 'Rust/WASM Hardware Node', 'Direct Drive Sync'],
  },
  executive_enterprise: {
    id: 'executive_enterprise',
    name: 'Sovereign Pro Enterprise',
    badge: 'SOVEREIGN OWNER',
    description: 'Executive Owner Vault, full PWA offline package, autonomous multi-platform deployment.',
    color: '#FFD700', // Sovereign Titanium Gold (No peach!)
    features: ['Full Executive Vault Access', 'Autonomous Multi-Platform Engine', 'Zero-Latency Pipeline'],
  },
};
