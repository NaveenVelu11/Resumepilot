/** Default global style configuration — passed into every template */
export const defaultStyleConfig = {
  fontFamily: 'Inter',
  fontSize: 11,        // px — base body font size
  lineHeight: 1.45,
  sectionSpacing: 14,  // px between sections
  primaryColor: '#6366f1',
  secondaryColor: '#64748b',
  headingSize: 22,     // px — name heading
  subheadingSize: 12,  // px — section titles
};

export const FONT_OPTIONS = [
  { label: 'Inter', value: 'Inter, sans-serif' },
  { label: 'Arial', value: 'Arial, sans-serif' },
  { label: 'Calibri', value: 'Calibri, sans-serif' },
  { label: 'Helvetica', value: 'Helvetica, sans-serif' },
  { label: 'Times New Roman', value: '"Times New Roman", Times, serif' },
  { label: 'Garamond', value: 'Garamond, serif' },
  { label: 'Georgia', value: 'Georgia, serif' },
  { label: 'Merriweather', value: 'Merriweather, serif' },
  { label: 'Roboto', value: 'Roboto, sans-serif' },
  { label: 'Playfair Display', value: '"Playfair Display", serif' },
  { label: 'Lato', value: 'Lato, sans-serif' },
  { label: 'Montserrat', value: 'Montserrat, sans-serif' },
  { label: 'Trebuchet MS', value: '"Trebuchet MS", sans-serif' },
  { label: 'Verdana', value: 'Verdana, sans-serif' },
  { label: 'Tahoma', value: 'Tahoma, sans-serif' },
];

/**
 * Converts a styleConfig object into a CSS-in-JS style object
 * suitable for injecting into a template wrapper div.
 */
export function buildRootStyle(style) {
  return {
    fontFamily: style.fontFamily,
    fontSize: `${style.fontSize}px`,
    lineHeight: style.lineHeight,
    '--primary': style.primaryColor,
    '--secondary': style.secondaryColor,
    '--section-gap': `${style.sectionSpacing}px`,
    '--heading-size': `${style.headingSize}px`,
    '--subheading-size': `${style.subheadingSize}px`,
  };
}
