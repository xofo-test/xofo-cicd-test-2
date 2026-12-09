/** The greeting the page shows, for a name or for everyone. */
export function greeting(name) {
  const who = typeof name === 'string' && name.trim() ? name.trim() : 'everyone';
  return `Hello, ${who}!`;
}
