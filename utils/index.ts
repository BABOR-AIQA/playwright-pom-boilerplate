export function randomEmail(prefix: string = 'user'): string {
  const n = Math.floor(Math.random() * 1e6);
  return `${prefix}${n}@example.com`;
}
