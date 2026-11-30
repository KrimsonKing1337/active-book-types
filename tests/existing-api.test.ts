import type { ReactElement } from 'react';

import type {
  BookAudioController,
  BookBackgroundEffect,
  BookComponentProps,
  BookRuntime,
  HardwareEffect,
} from '@active-book/types';

// Hosts implement the runtime hooks and custom components consume their typed controllers.
const audio: BookAudioController = {
  audio: null,
  play: () => undefined,
  pause: () => undefined,
  stop: () => undefined,
  setRelativeVolume: () => {},
  remove: () => {},
};

const book: BookRuntime = {
  mode: 'editor',
  components: {
    P: () => null,
    H1: () => null,
    H2: () => null,
  },
  hooks: {
    useAudioController: () => audio,
    useHardwareController: () => ({
      play: () => undefined,
      pause: () => {},
      stop: () => {},
    }),
    useBackground: () => () => {},
  },
};

const componentProps: BookComponentProps = { book };

const image: BookBackgroundEffect = {
  id: 'background-image',
  kind: 'image',
  image: {
    id: 'image-1',
    src: 'assets/forest.webp',
  },
};

const video: BookBackgroundEffect = {
  id: 'background-video',
  kind: 'video',
  autoPlay: 'onRangeEnter',
  video: {
    id: 'video-1',
    src: 'assets/rain.webm',
    muted: true,
    loop: true,
  },
};

const destroyImage: () => void = book.hooks.useBackground(image);
const destroyVideo: () => void = book.hooks.useBackground(video);

declare const element: ReactElement;

const component: BookBackgroundEffect = {
  id: 'background-component',
  kind: 'component',
  // @ts-expect-error Visual implementations belong to definitions, not hook parameters.
  Component: element,
};

const oldBackgroundVideo: BookBackgroundEffect = {
  ...video,
  video: {
    id: 'video-1',
    src: 'assets/rain.webm',
    // @ts-expect-error The visual effect stores the autoplay mode at the top level.
    autoPlay: true,
  },
};

const flashlight: HardwareEffect = {
  type: 'flashlight',
  id: 'light',
  lifetime: { type: 'range', range: [{ from: 1, to: 2 }] },
  duration: 200,
  autoPlay: 'onPageEnter',
  withFrameShadow: true,
};

void book.hooks.useHardwareController(flashlight.id).play();

const invalidFlashlight: HardwareEffect = {
  ...flashlight,
  // @ts-expect-error Hardware effects use the shared autoplay mode.
  playOnLoad: true,
};
