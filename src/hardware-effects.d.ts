import type { EffectAutoPlay, EffectLifetime } from './effect-lifetime.js';

export type HardwareTiming = {
  duration: number;
  delay?: number;
  /** Defaults to 'never'. */
  autoPlay?: EffectAutoPlay;
};

export type FlashlightFeedback = {
  withFrameShadow?: boolean;
  speed?: number;
};

export type VibrationEffectOptions = HardwareTiming & {
  id: string;
  lifetime: EffectLifetime;
};

export type FlashlightEffectOptions = VibrationEffectOptions & FlashlightFeedback;

/** Compiled positional description owned by the book session. */
export type HardwareEffect =
  | VibrationEffectOptions & {
    type: 'vibration';
  }
  | FlashlightEffectOptions & {
    type: 'flashlight';
  };

export type HardwarePlayback = {
  play: () => void | Promise<void>;
  /** A hardware pulse has no resumable position. */
  pause: () => void;
  stop: () => void;
};
