export function normalizeReferenceSearch(value: string) {
  return value.toLowerCase().replaceAll('−', '-').replaceAll('×', '*').replace(/\s+/g, '');
}
