const DEFAULT_EXCERPT_LENGTH = 220;

export function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export function createExcerpt(markdown: string, maxLength = DEFAULT_EXCERPT_LENGTH) {
  const plain = markdown
    .replace(/`{1,3}[^`]*`{1,3}/g, "")
    .replace(/[*_>#`~\[\]]/g, "")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\s+/g, " ")
    .trim();

  if (plain.length <= maxLength) {
    return plain;
  }

  return `${plain.slice(0, maxLength).trim()}…`;
}
