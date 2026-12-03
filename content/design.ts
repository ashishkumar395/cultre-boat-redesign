// All wording for the /design page lives here. Headings match cultreboat.com/design.
export const DESIGN_HERO = { eyebrow: 'Decoding Branding', title: 'Design' };

export type DesignSection = {
  id: string;
  label: string; // short name used on the jump button
  title: string;
  subtitle: string;
  columns: 2 | 3;
  imageIds: string[];
};

export const DESIGN_SECTIONS: DesignSection[] = [
  {
    id: 'identity',
    label: 'Identity',
    title: 'Brand Identity Design',
    subtitle: 'Tone Of Voice',
    columns: 3,
    imageIds: ['design/traditional-fashion', 'design/gurorganic-campaign', 'design/fashion-photography'],
  },
  {
    id: 'strategy',
    label: 'Strategy',
    title: 'Creative Direction and Strategy',
    subtitle: 'Brand Positioning',
    columns: 2,
    imageIds: ['design/kalki-fashion', 'design/product-photography'],
  },
  {
    id: 'visual-vocabulary',
    label: 'Visual Vocabulary',
    title: 'Visual Vocabulary',
    subtitle: 'Exhibition Guidelines',
    columns: 2,
    imageIds: ['design/visual-vocabulary-1', 'design/visual-vocabulary-2'],
  },
  {
    id: 'print',
    label: 'Print and Digital',
    title: 'Print and Digital Design',
    subtitle: 'Collaterals',
    columns: 2,
    imageIds: ['design/print-1', 'design/print-2'],
  },
];

export const LAYOUTS_LINK = 'https://www.instagram.com/stories/highlights/17907148600374825/';
