export function slugify(text = '') {
  return String(text)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

/**
 * Generates a unique slug by checking existence via `existsFn(candidateSlug)`.
 */
export async function generateUniqueSlug(baseText, existsFn, fallbackPrefix = 'item') {
  const base = slugify(baseText) || `${fallbackPrefix}-${Date.now()}`;
  let candidate = base;
  let counter = 2;

  while (await existsFn(candidate)) {
    candidate = `${base}-${counter}`;
    counter += 1;
  }

  return candidate;
}
