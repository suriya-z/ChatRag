export interface SuggestionItem {
  id?: string;
  text: string;
}

export interface SuggestionGroup {
  id?: string;
  label: string;
  icon: string;
  items: SuggestionItem[];
}

/** The suggestion groups the owner configured (NEXT_PUBLIC_SUGGESTION_GROUPS). None configured means none shown. */
export function resolveSuggestionGroups(json: string): SuggestionGroup[] {
  if (!json) return [];
  try {
    const config = JSON.parse(json);
    return Array.isArray(config.groups) ? config.groups : [];
  } catch {
    return [];
  }
}
