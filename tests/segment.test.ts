import type {
  BookCarouselSlideNode,
  BookContentDocument,
  BookSegmentNode,
  BookStoryWindowBlockNode,
} from '@active-book/types';

const segment: BookSegmentNode = {
  type: 'segment',
  attrs: {
    id: 'clearing',
    label: 'Лесная поляна',
    showLabel: true,
    isInitial: true,
    effectIds: ['ambience', 'lighting'],
  },
  content: [
    { type: 'paragraph' },
    { type: 'heading', attrs: { level: 2 } },
    { type: 'image', attrs: { src: 'assets/image.svg' } },
    { type: 'video', attrs: { src: 'assets/movie.webm' } },
    { type: 'coreComponent', attrs: { name: 'Badge', package: 'fixture-parts' } },
    {
      type: 'carousel',
      content: [
        {
          type: 'carouselSlide',
          content: [{ type: 'image', attrs: { src: 'assets/slide.svg' } }],
        },
      ],
    },
  ],
};

const document: BookContentDocument = { type: 'doc', content: [segment] };
void document;

// @ts-expect-error Segments require at least one narrative block.
const empty: BookSegmentNode = { ...segment, content: [] };
void empty;

// @ts-expect-error A segment cannot contain another segment.
const nested: BookSegmentNode = { ...segment, content: [segment] };
void nested;

// @ts-expect-error Slide content cannot contain segments.
const slide: BookCarouselSlideNode = { type: 'carouselSlide', content: [segment] };
void slide;

// @ts-expect-error Windows cannot contain segments.
const windowBlock: BookStoryWindowBlockNode = segment;
void windowBlock;

// @ts-expect-error Omit absent effect references.
const nullEffect: BookSegmentNode = { ...segment, attrs: { ...segment.attrs, effectIds: null } };
void nullEffect;

// @ts-expect-error Effect references are arrays even when there is only one effect.
const scalarEffect: BookSegmentNode = { ...segment, attrs: { ...segment.attrs, effectIds: 'ambience' } };
void scalarEffect;
