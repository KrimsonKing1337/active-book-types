import type { AuthoredEffect } from '@active-book/types';

const effect: AuthoredEffect = {
  id: '296b1f94-8273-4bf8-b950-432767a0797a',
  name: 'Sound',
  kind: 'audio',
  pageIds: ['chapter'],
  options: { autoPlay: 'onRangeEnter' },
};

// @ts-expect-error UUIDs are stable once an author effect exists.
effect.id = 'replacement';

const invalid: AuthoredEffect = {
  id: '1397c219-4d04-4364-922d-c850d10360a8',
  name: 'Pulse',
  kind: 'vibration',
  pageIds: [],
  options: {
    duration: 250,
    // @ts-expect-error Audio parameters belong to audio effects.
    fadeOut: true,
  },
};

const draft = [effect, invalid];
void draft;
