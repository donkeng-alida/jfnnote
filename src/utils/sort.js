export function compareText(a, b, locale = 'fr') {
  const left = String(a ?? '').trim();
  const right = String(b ?? '').trim();
  if (!left && !right) return 0;
  if (!left) return 1;
  if (!right) return -1;
  return left.localeCompare(right, locale, { sensitivity: 'base', numeric: true });
}

export function sortByText(list, getText, locale = 'fr') {
  if (!Array.isArray(list)) return [];
  const copy = [...list];
  copy.sort((a, b) => compareText(getText(a), getText(b), locale));
  return copy;
}

