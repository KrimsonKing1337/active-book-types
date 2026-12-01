import type { AudioEffect } from './audio-effects.js';
import type { FlashlightFeedback, HardwareTiming } from './hardware-effects.js';
import type { VisualEffectInstance } from './visual-effects.js';

export type EffectFolder = {
  readonly id: string;
  name: string;
};

export type AuthoredEffectBase = {
  readonly id: string;
  name: string;
  pageIds: string[];
  folderId?: string;
};

export type AuthoredAudioOptions = Omit<AudioEffect, 'id' | 'lifetime' | 'src'> & {
  src?: string;
};
export type AuthoredVisualOptions = Omit<VisualEffectInstance, 'id'>;

export type AuthoredAudioEffect = AuthoredEffectBase & {
  kind: 'audio';
  options: AuthoredAudioOptions;
};

export type AuthoredVisualEffect = AuthoredEffectBase & {
  kind: 'visual';
  options: AuthoredVisualOptions;
};

export type AuthoredVibrationEffect = AuthoredEffectBase & {
  kind: 'vibration';
  options: HardwareTiming;
};

export type AuthoredFlashlightEffect = AuthoredEffectBase & {
  kind: 'flashlight';
  options: HardwareTiming & FlashlightFeedback;
};

export type AuthoredEffect =
  | AuthoredAudioEffect
  | AuthoredVisualEffect
  | AuthoredVibrationEffect
  | AuthoredFlashlightEffect;
