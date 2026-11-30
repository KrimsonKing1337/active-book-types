/** Inclusive page positions in the current book order. */
export type PageRange = {
  from: number;
  to: number;
};

/** Internal scope contract. Book compilation supplies 1-based positions. */
export type EffectLifetime<Page extends string | number = number> =
  | {
      type: 'page';
      page: Page;
    }
  | {
      type: 'range';
      range: readonly PageRange[];
    };

/** When an effect starts automatically within its lifetime. */
export type EffectAutoPlay = 'never' | 'onRangeEnter' | 'onPageEnter';
