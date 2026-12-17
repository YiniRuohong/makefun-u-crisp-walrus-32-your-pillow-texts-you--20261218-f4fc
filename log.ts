export function label(name: string): string {
  return `${name.padEnd(6)}:`;
}

export function count(n: number): string {
  return `${n} character${n === 1 ? "" : "s"}`;
}

export function line(name: string, value: string): string {
  return `${label(name)} ${value}`;
}