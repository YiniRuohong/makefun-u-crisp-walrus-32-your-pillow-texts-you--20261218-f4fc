export function tag(name: string): string {
  return `[${name}]`;
}

export function characters(n: number): string {
  return `${n} character${n === 1 ? "" : "s"}`;
}

export function report(n: number): string {
  return `${tag("length")} ${characters(n)}`;
}
