export function matchesSearch(text: string, searchText: string): boolean {
  return text.toLowerCase().includes(searchText.trim().toLowerCase());
}
