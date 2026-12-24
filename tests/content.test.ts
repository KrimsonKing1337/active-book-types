import type {
  BookContentDocument,
  BookContentNode,
  BookCarouselNode,
  BookCarouselSlideNode,
  BookListItemNode,
  BookTextMark,
  BookTextPreset,
} from '@active-book/types';

const marks: BookTextMark[] = [
  { type: 'bold' },
  { type: 'underline' },
  {
    type: 'textStyle',
    attrs: { presetId: null, overrides: { color: '#12467A', fontSize: 24, fontFamily: 'serif' } },
  },
  {
    type: 'link',
    attrs: {
      href: 'https://example.com',
      target: '_blank',
      rel: null,
    },
  },
];

const preset: BookTextPreset = {
  id: 'builtin.action',
  name: 'Trigger',
  style: { weight: 700, underline: true },
};

const presetMark: BookTextMark = {
  type: 'textStyle',
  attrs: { presetId: preset.id, overrides: { weight: 400, underline: null } },
};

void presetMark;

const withoutReference: BookTextMark = {
  type: 'textStyle',
  // @ts-expect-error Local-only styles explicitly use presetId: null.
  attrs: { overrides: { weight: 400 } },
};

void withoutReference;

const document: BookContentDocument = {
  type: 'doc',
  content: [
    {
      type: 'heading',
      attrs: { level: 1 },
      content: [{ type: 'text', text: 'Title', marks }],
    },
    { type: 'paragraph' },
  ],
};

const invalidHeading: BookContentNode = {
  type: 'heading',
  // @ts-expect-error Only heading levels 1 and 2 belong to this contract.
  attrs: { level: 3 },
};

const obsolete: BookContentNode = {
  // @ts-expect-error Historical text node names are not aliases.
  type: 'P',
};

const invalidMark: BookTextMark = {
  // @ts-expect-error Unsupported marks must be diagnosed rather than discarded.
  type: 'textAction',
};

const invalidStyle: BookTextMark = {
  type: 'textStyle',
  // @ts-expect-error CSS declarations outside the inline style contract are invalid.
  attrs: { presetId: null, overrides: { margin: '4px' } },
};

const invalidFont: BookTextMark = {
  type: 'textStyle',
  // @ts-expect-error Only the font choices supplied by the editor can be saved.
  attrs: { presetId: null, overrides: { fontFamily: 'Comic Sans MS' } },
};

void [document, invalidHeading, obsolete, invalidMark, invalidStyle, invalidFont];

const carousel: BookCarouselNode = {
  type: 'carousel',
  content: [{
    type: 'carouselSlide',
    content: [
      { type: 'paragraph', content: [{ type: 'text', text: 'Slide', marks }] },
      { type: 'heading', attrs: { level: 2 } },
      {
        type: 'orderedList',
        attrs: { start: 3 },
        content: [{
          type: 'listItem',
          content: [
            { type: 'paragraph', attrs: { textAlign: 'justify' }, content: [{ type: 'text', text: 'Item', marks }] },
            { type: 'bulletList', content: [{ type: 'listItem', content: [{ type: 'paragraph' }] }] },
          ],
        }],
      },
      { type: 'coreComponent', attrs: { name: 'Badge', package: 'fixture-parts' } },
    ],
  }],
};

const invalidSlide: BookCarouselSlideNode = {
  type: 'carouselSlide',
  // @ts-expect-error A carousel is not an ordinary slide block.
  content: [carousel],
};

const slideAtRoot: BookContentDocument = {
  type: 'doc',
  // @ts-expect-error Slides must be children of a carousel.
  content: [carousel.content[0]],
};

const invalidListItem: BookListItemNode = {
  type: 'listItem',
  // @ts-expect-error List items cannot contain core components.
  content: [
    { type: 'paragraph' },
    { type: 'coreComponent', attrs: { name: 'Badge' } },
  ],
};

const invalidAlignment: BookContentNode = {
  type: 'paragraph',
  // @ts-expect-error Alignment uses the four supported directions.
  attrs: { textAlign: 'inherit' },
};

void [carousel, invalidSlide, slideAtRoot, invalidListItem, invalidAlignment];
