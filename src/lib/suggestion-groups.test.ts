import { describe, it, expect } from 'vitest';
import { resolveSuggestionGroups } from './suggestion-groups';

describe('suggestion chips on the chat home', () => {
  it('shows none when the owner has configured none', () => {
    expect(resolveSuggestionGroups('')).toEqual([]);
  });

  it('shows the groups the owner configured', () => {
    const json = JSON.stringify({ groups: [{ label: 'HR policies', icon: 'FileText', items: [{ text: 'How many leave days do I have?' }] }] });
    expect(resolveSuggestionGroups(json).map(g => g.label)).toEqual(['HR policies']);
  });

  it('shows none when the configuration is not valid JSON', () => {
    expect(resolveSuggestionGroups('{broken')).toEqual([]);
  });
});
