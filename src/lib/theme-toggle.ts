export type ResolvedTheme = 'dark' | 'light';

/** The theme a click on the toggle moves to: the opposite of what is on screen now. */
export function nextTheme(resolvedTheme: ResolvedTheme): ResolvedTheme {
  return resolvedTheme === 'light' ? 'dark' : 'light';
}
