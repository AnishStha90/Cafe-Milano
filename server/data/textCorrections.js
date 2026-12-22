/**
 * Original site text that described Cafe Milano as a coffee importer, with its corrected wording.
 * Used by `npm run seed` to correct copies saved in the admin. Only exact matches are replaced,
 * so text the team has rewritten is never touched.
 */
export const TEXT_CORRECTIONS = new Map([
  [
    'Cafe Milano brings carefully selected coffee and exceptional coffee experiences closer to Nepal. Discover our coffee and the upcoming Cafe Milano Coffee Experience Center.',
    'Cafe Milano offers 100% Nepalese coffee, carefully selected. Discover our coffee and the upcoming Cafe Milano Coffee Experience Center.',
  ],
  [
    'Cafe Milano brings carefully selected coffee and exceptional coffee experiences closer to Nepal.',
    '100% Nepalese coffee, carefully selected and shared with care.',
  ],
  [
    'Bringing Exceptional Coffee Experiences Closer to Nepal.',
    '100% Nepalese Coffee, Selected With Care.',
  ],
  [
    'Coffee Importer · Nepal',
    '100% Nepalese Coffee',
  ],
  [
    'We select coffee with attention to quality and character, and we bring it to Nepal with the same respect it receives at origin. From the first aroma to the last sip, every step matters.',
    'Our coffee is 100% Nepalese. We select it with attention to quality and character, and we treat it with respect at every step. From the first aroma to the last sip, every detail matters.',
  ],
  [
    'Bringing Better Coffee Experiences to Nepal',
    '100% Nepalese Coffee',
  ],
  [
    'Our goal is simple: to make exceptional coffee experiences more accessible across Nepal.',
    'Our goal is simple: to share exceptional coffee from Nepal with more people.',
  ],
  [
    'Cafe Milano is a coffee importer bringing carefully selected coffee and exceptional coffee experiences closer to Nepal.',
    'Cafe Milano offers 100% Nepalese coffee, carefully selected, and is preparing the Cafe Milano Coffee Experience Center.',
  ],
  [
    'An importer of coffee and a curator of coffee experiences, bringing exceptional coffee closer to Nepal.',
    '100% Nepalese coffee, chosen for quality and character and shared with care.',
  ],
]);

/** Returns `value` with every exact match corrected, at any depth. */
export function correctText(value) {
  if (typeof value === 'string') return TEXT_CORRECTIONS.get(value) ?? value;
  if (Array.isArray(value)) return value.map(correctText);
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, correctText(v)]));
  return value;
}
