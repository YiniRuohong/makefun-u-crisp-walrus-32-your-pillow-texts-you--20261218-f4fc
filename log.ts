export function tag(name: string): string {
  return `[${name}]`;
}

export function formatCount(n: number): string {
  const unit = n === 1 ? "character" : "characters";
  return `${n} ${unit}`;
}

export function formatPath(p: string): string {
  const segments = p.split("/").filter(Boolean);
  return segments.slice(-2).join("/") || p;
}