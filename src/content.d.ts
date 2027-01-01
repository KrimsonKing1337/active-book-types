import type { BookImageNode, BookVideoNode } from './media.js';

/** The supported ProseMirror JSON contract. These declarations contain no editor or runtime implementation. */
export type BookLinkAttributes = {
  href: string;
  target?: string | null;
  rel?: string | null;
  class?: string | null;
};

export type BookTextMarkDefaultTypes =
  | 'bold'
  | 'italic'
  | 'strike'
  | 'underline'
  | 'code';

export type BookTextFont = 'roboto' | 'serif' | 'monospace';

/** Supported presentation properties for text runs and book presets. */
export type BookTextStyle = {
  /** Opaque #RRGGBB color. */
  color?: string;
  /** Opaque #RRGGBB color. */
  backgroundColor?: string;
  /** Integer CSS pixels at the reader's default text scale, from 8 to 96. */
  fontSize?: number;
  fontFamily?: BookTextFont;
  weight?: 400 | 600 | 700;
  underline?: boolean;
  /** Finite opacity greater than zero and at most one. */
  opacity?: number;
  motion?: 'none' | 'nudge';
};

/** Omit a key to inherit the preset. Null clears that key back to the base style. */
export type BookTextStyleOverrides = {
  [Key in keyof BookTextStyle]: BookTextStyle[Key] | null;
};

export type BookTextStyleAttributes = {
  presetId: string | null;
  overrides: BookTextStyleOverrides;
};

/** Stored definition, including a snapshot when created from an Editor builtin. */
export type BookTextPreset = {
  id: string;
  name: string;
  style: BookTextStyle;
};

type BookTextActionIdentity = {
  /** One contiguous interactive phrase, including runs split by formatting. Unique within the page. */
  id: string;
};

export type BookOpenWindowTextAction = BookTextActionIdentity & {
  type: 'openWindow';
  windowId: string;
};

export type BookAudioCommand = 'play' | 'pause' | 'stop';

export type BookAudioTextAction = BookTextActionIdentity & {
  type: 'audio';
  /** ID of an audio effect from book.effects assigned to this page. */
  effectId: string;
  command: BookAudioCommand;
};

export type BookTextActionAttributes = BookOpenWindowTextAction | BookAudioTextAction;

export type BookTextActionMark = {
  type: 'textAction';
  attrs: BookTextActionAttributes;
};

export type BookTextMark =
  | {
    type: BookTextMarkDefaultTypes;
  }
  | {
    type: 'link';
    attrs: BookLinkAttributes;
  }
  | {
    type: 'textStyle';
    attrs: BookTextStyleAttributes;
  }
  | BookTextActionMark;

export type BookTextNode = {
  type: 'text';
  text: string;
  marks?: BookTextMark[];
};

export type BookHardBreakNode = {
  type: 'hardBreak';
  marks?: BookTextMark[];
};

export type BookInlineNode = BookTextNode | BookHardBreakNode;

export type BookTextAlignment = 'left' | 'center' | 'right' | 'justify';

export type BookTextBlockAttrs = {
  /** Omit or pass null to use the reader's default alignment. */
  textAlign?: BookTextAlignment | null;
};

export type BookParagraphNode = {
  type: 'paragraph';
  attrs?: BookTextBlockAttrs;
  content?: BookInlineNode[];
};

export type BookHeadingNodeAttrs = BookTextBlockAttrs & {
  level: 1 | 2;
};

export type BookHeadingNode = {
  type: 'heading';
  attrs: BookHeadingNodeAttrs;
  content?: BookInlineNode[];
};

export type BookTextBlockNode = BookParagraphNode | BookHeadingNode | BookListNode;
export type BookListItemBlockNode = BookTextBlockNode;

/** TipTap requires a paragraph at the beginning of each list item. */
export type BookListItemNode = {
  type: 'listItem';
  content: [BookParagraphNode, ...BookListItemBlockNode[]];
};

export type BookBulletListNode = {
  type: 'bulletList';
  content: [BookListItemNode, ...BookListItemNode[]];
};

export type BookOrderedListNode = {
  type: 'orderedList';
  attrs?: {
    start?: number;
    type?: '1' | 'a' | 'A' | 'i' | 'I' | null;
  };
  content: [BookListItemNode, ...BookListItemNode[]];
};

export type BookListNode = BookBulletListNode | BookOrderedListNode;

export type BookComponentNode = {
  type: 'coreComponent';
  attrs: {
    name: string;
    package?: string | null;
  };
};

/** Ordinary blocks usable in a slide; carousels and segments are deliberately excluded. */
export type BookSlideBlockNode =
  | BookParagraphNode
  | BookHeadingNode
  | BookListNode
  | BookComponentNode
  | BookImageNode
  | BookVideoNode;

export type BookCarouselSlideNode = {
  type: 'carouselSlide';
  content: BookSlideBlockNode[];
};

export type BookCarouselNode = {
  type: 'carousel';
  content: BookCarouselSlideNode[];
};

export type BookSegmentAttributes = {
  /** Stable ID unique on the page. */
  id: string;
  /** Author's title and accessible name of the selection button. */
  label: string;
  /** Show the segment title in Reader. Defaults to false. */
  showLabel?: boolean;
  /** At most one segment on a page can be initial. */
  isInitial?: boolean;
  /** Unique IDs of manually played catalog effects assigned to this page. */
  effectIds?: string[];
};

type BookNarrativeBlockNode = BookSlideBlockNode | BookCarouselNode;

/** Segments appear only at the root and contain the same ordinary blocks as the page. */
export type BookSegmentNode = {
  type: 'segment';
  attrs: BookSegmentAttributes;
  content: [BookNarrativeBlockNode, ...BookNarrativeBlockNode[]];
};

export type BookBlockNode = BookNarrativeBlockNode | BookSegmentNode;
export type BookContentNode = BookBlockNode | BookInlineNode | BookCarouselSlideNode | BookListItemNode;

export type BookStoryWindowBlockNode = BookTextBlockNode | BookImageNode | BookVideoNode | BookCarouselNode;

/** A page-local definition. Its blocks and slides cannot contain text actions or custom components. */
export type BookStoryWindowNode = {
  type: 'storyWindow';
  attrs: {
    id: string;
    title: string;
  };
  content: [BookStoryWindowBlockNode, ...BookStoryWindowBlockNode[]];
};

export type BookContentDocument = {
  type: 'doc';
  attrs?: Record<string, unknown>;
  /** The visible page blocks are followed by zero or more window definitions. */
  content: (BookBlockNode | BookStoryWindowNode)[];
};
