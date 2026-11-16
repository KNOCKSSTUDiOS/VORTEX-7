export type MediaMedium =
  | 'nch_suite'
  | 'ai_battle'
  | 'bioscience'
  | 'gemini_ai'
  | 'video'
  | 'audio'
  | 'picture'
  | 'mesh3d'
  | 'content'
  | 'storage'
  | 'cinema'
  | 'chat';

export type DualEngineView = 'split' | 'single' | 'matrix' | 'full_tile' | 'generator-focus' | 'editor-focus';

export type SubscriptionTierId = 'starter' | 'creator' | 'studio' | 'executive_enterprise';

export type AspectRatioType =
  | 'imax_1.43'
  | 'cinemascope_2.39'
  | 'standard_16_9'
  | 'portrait_9_16'
  | '1.43:1'
  | '16:9'
  | '2.39:1'
  | '9:16'
  | '1:1';

export interface TelemetryState {
  smartRouterActive: boolean;
  tempestNodeSynced: boolean;
  infinityCoreOptimized: boolean;
  rustZeroCopyOps: number;
  wasmLatencyMs: number;
  memoryBufferMb: number;
  fps: number;
  resolution?: string;
  computeLatencyMs?: number;
  activeThreads?: number;
  activeKernels?: number;
  routeMode?: string;
  rustMemorySafeVerified?: boolean;
  wasmMirrorsActive?: number;
}

export interface OwnerProfile {
  email: string;
  isOwner: boolean;
  role: string;
  licenseKey: string;
  hardwareKey: string;
  unlockedAt: string;
}

export interface StudioAsset {
  id: string;
  name: string;
  category: 'video' | 'audio' | 'image' | '3d' | 'script';
  size: string;
  format: string;
  resolution?: string;
  dateAdded: string;
  downloadUrl?: string;
}

export interface TimelineClip {
  id: string;
  trackId: string;
  title: string;
  startSec: number;
  durationSec: number;
  color: string;
  visemePhoneme?: string;
  thumbnailUrl?: string;
}

export interface ColorGradeState {
  exposure: number;
  contrast: number;
  saturation: number;
  temperature: number;
  tint: number;
  vintageMatrix: string;
  lift?: number;
  gamma?: number;
  gain?: number;
  bwConversion?: boolean;
  pencilSketchMode?: boolean;
  pencilHatchDensity?: number;
  pencilLineWeight?: number;
}

export interface ParametricBand {
  id: string | number;
  label?: string;
  freq: number;
  gain: number;
  q: number;
  type?: BiquadFilterType | string;
}

export interface VisemePhoneme {
  phoneme?: string;
  viseme?: string;
  weight?: number;
  active?: boolean;
  jawOpen?: number;
  mouthPucker?: number;
  mouthWide?: number;
  lipPress?: number;
}

export interface AudioEngineState {
  isPlaying: boolean;
  masterVolume: number;
  eqBands: ParametricBand[];
  subHarmonicPunch?: boolean;
  visemeActive?: boolean;
  spatialX?: number;
  spatialY?: number;
  bpm?: number;
  sub808Decay?: number;
  sub808Drive?: number;
  sub808Harmonics?: number;
  spatialSurroundMode?: string;
  activeViseme?: string;
}

export interface ThreeDMeshConfig {
  meshType?: string;
  wireframe: boolean;
  color?: string;
  roughness: number;
  metalness: number;
  clearcoat?: number;
  emissiveIntensity?: number;
  vertexDisplacement?: number;
  lifeMeshTracking: boolean;
  rotationSpeed: number;
  modelType?: string;
  vertexCount?: number;
}

export interface StoryboardScene {
  id: string;
  sceneNumber: number;
  slugline: string;
  description: string;
  dialogue: string;
  character: string;
  phonemes: string;
  shotType: string;
  lensFocal: string;
  durationSec: number;
}

export interface TerminalLog {
  id: string;
  timestamp: string;
  message?: string;
  text?: string;
  level: 'info' | 'warn' | 'error' | 'success' | 'wasm';
}

export type PresetCategory =
  | 'broadcast'
  | 'cinema'
  | 'social'
  | 'social_media'
  | 'audio'
  | 'archive'
  | 'imax'
  | 'all'
  | 'custom';

export interface ExportPreset {
  id: string;
  name: string;
  category: PresetCategory;
  codec: string;
  container: string;
  resolution: string;
  bitrate: string;
  colorSpace: string;
  hardwareAcceleration?: boolean;
  fps?: number | string;
  audioChannels?: string;
  isDefault?: boolean;
  notes?: string;
  createdAt?: string | number;
}

export interface NchAppTile {
  id: string;
  name: string;
  category: string;
  desc?: string;
  description?: string;
  subTitle?: string;
  categoryLabel?: string;
  targetMedium?: MediaMedium;
  badge?: string;
  icon: string | any;
  actionUrl?: string;
  actionId?: string;
  platform?: string;
}
