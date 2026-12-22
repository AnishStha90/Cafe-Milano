/** Shared coffee vocabulary, plus the logic behind the Our Coffee filters and the coffee finder. */

export const roastLabels = {
  light: 'Light',
  'medium-light': 'Medium-light',
  medium: 'Medium',
  'medium-dark': 'Medium-dark',
  dark: 'Dark',
  'to-be-confirmed': 'To be confirmed',
};

const ROAST_ORDER = ['light', 'medium-light', 'medium', 'medium-dark', 'dark'];

/** 1 (light) to 5 (dark), or 0 when the roast is not known. */
export const roastScore = (level) => ROAST_ORDER.indexOf(level) + 1;

// Keep `value`s and `key`s in sync with server/config/constants.js.
export const BREW_METHODS = [
  { value: 'espresso', label: 'Espresso' },
  { value: 'milk', label: 'Milk drinks' },
  { value: 'filter', label: 'Filter & pour-over' },
  { value: 'french-press', label: 'French press' },
];

export const FLAVOURS = [
  { key: 'body', label: 'Body' },
  { key: 'sweetness', label: 'Sweetness' },
  { key: 'acidity', label: 'Acidity' },
  { key: 'bitterness', label: 'Bitterness' },
];

const isScore = (n) => Number.isInteger(n) && n >= 1 && n <= 5;

/** Flavour scales that have a usable value: [{ key, label, value }]. */
export const flavourScales = (product) =>
  FLAVOURS.map((f) => ({ ...f, value: product?.flavour?.[f.key] })).filter((f) => isScore(f.value));

const brewMethodsOf = (product) => (Array.isArray(product?.brewMethods) ? product.brewMethods : []);

/** "Whole bean · Espresso" → "Whole bean". Unconfirmed types return an empty string. */
export const typeOf = (product) => {
  const type = String(product?.coffeeType || '').split('·')[0].trim();
  return /to be confirmed/i.test(type) ? '' : type;
};

/** Filter groups built from the products themselves, so every option matches at least one coffee. */
export function filterGroups(products) {
  const types = [...new Set(products.map(typeOf).filter(Boolean))];
  return [
    {
      key: 'roast',
      label: 'Roast',
      options: ROAST_ORDER.filter((r) => products.some((p) => p.roastLevel === r)).map((r) => ({ value: r, label: roastLabels[r] })),
    },
    { key: 'type', label: 'Type', options: types.map((t) => ({ value: t, label: t })) },
    { key: 'brew', label: 'Best for', options: BREW_METHODS.filter((b) => products.some((p) => brewMethodsOf(p).includes(b.value))) },
  ].filter((group) => group.options.length > 1);
}

export const filterProducts = (products, { roast, type, brew }) =>
  products.filter(
    (p) => (!roast || p.roastLevel === roast) && (!type || typeOf(p) === type) && (!brew || brewMethodsOf(p).includes(brew))
  );

export const STRENGTHS = [
  { value: 'light', label: 'Light and delicate', target: 1.5, reason: 'light' },
  { value: 'balanced', label: 'Balanced', target: 3, reason: 'balanced' },
  { value: 'bold', label: 'Strong and bold', target: 5, reason: 'bold' },
];

export const TASTES = [
  { value: 'bright', label: 'Bright and fruity', flavour: 'acidity', reason: 'bright' },
  { value: 'sweet', label: 'Sweet and smooth', flavour: 'sweetness', reason: 'sweet' },
  { value: 'rich', label: 'Rich and bitter', flavour: 'bitterness', reason: 'rich' },
];

const hasProfile = (p) => roastScore(p.roastLevel) > 0 || flavourScales(p).length > 0 || brewMethodsOf(p).length > 0;

/** Products the finder can reason about. */
export const matchable = (products) => products.filter(hasProfile);

/**
 * Picks the closest coffee to the finder answers. Brewing counts most, then strength (roast and
 * body), then taste. `reasons` lists only the answers the coffee really meets.
 */
export function recommend(products, answers) {
  const brew = BREW_METHODS.find((b) => b.value === answers.brew);
  const strength = STRENGTHS.find((s) => s.value === answers.strength);
  const taste = TASTES.find((t) => t.value === answers.taste);

  const scored = matchable(products).map((product) => {
    const reasons = [];
    let score = 0;

    if (brew && brewMethodsOf(product).includes(brew.value)) {
      score += 4;
      reasons.push(`suited to ${brew.label.toLowerCase()}`);
    }

    const levels = [roastScore(product.roastLevel), product.flavour?.body].filter(isScore);
    if (strength && levels.length) {
      const distance = Math.abs(levels.reduce((a, b) => a + b, 0) / levels.length - strength.target);
      score += Math.max(0, 3 - distance);
      if (distance <= 1) reasons.push(strength.reason);
    }

    const tasteScore = product.flavour?.[taste?.flavour];
    if (isScore(tasteScore)) {
      score += tasteScore / 2;
      if (tasteScore >= 4) reasons.push(taste.reason);
    }

    return { product, score, reasons };
  });

  return scored.sort((a, b) => b.score - a.score)[0] || null;
}
