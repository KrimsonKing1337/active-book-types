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

/** Local overrides for an inline text run. Omitted values inherit from the surrounding text. */
export type BookTextStyle = {
  /** Opaque #RRGGBB color. */
  color?: string;
  /** Opaque #RRGGBB color. */
  backgroundColor?: string;
  /** Integer CSS pixels at the reader's default text scale, from 8 to 96. */
  fontSize?: number;
  fontFamily?: BookTextFont;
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
    attrs: {
      overrides: BookTextStyle;
    };
  };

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

export type BookListItemBlockNode = BookParagraphNode | BookHeadingNode | BookListNode;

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

export type BookBlockNode = BookSlideBlockNode | BookCarouselNode;
export type BookContentNode = BookBlockNode | BookInlineNode | BookCarouselSlideNode | BookListItemNode;

export type BookContentDocument = {
  type: 'doc';
  attrs?: Record<string, unknown>;
  content: BookBlockNode[];
};
