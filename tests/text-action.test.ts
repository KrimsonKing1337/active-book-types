import type {
  BookAudioTextAction,
  BookTextActionAttributes,
  BookTextActionMark,
} from '@active-book/types';

const audio: BookAudioTextAction = {
  id: 'forest-play',
  type: 'audio',
  effectId: 'e3251bb3-0c8a-4589-9980-fa208f9a8ece',
  command: 'play',
};

const mark: BookTextActionMark = { type: 'textAction', attrs: audio };

const readTarget = (action: BookTextActionAttributes): string => {
  switch (action.type) {
    case 'openWindow':
      return action.windowId;
    case 'audio':
      return action.effectId;
  }
};

readTarget(mark.attrs);
readTarget({
  id: 'note',
  type: 'openWindow',
  windowId: 'window-1',
});

// @ts-expect-error Audio actions require an explicit command.
readTarget({ id: audio.id, type: 'audio', effectId: audio.effectId });
// @ts-expect-error Only the three commands supported by the audio controller are allowed.
readTarget({ ...audio, command: 'toggle' });
// @ts-expect-error A window action cannot carry audio-specific attributes.
readTarget({ type: 'openWindow', id: 'note', windowId: 'window-1', command: 'play' });
