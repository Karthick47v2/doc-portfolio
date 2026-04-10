export function hasPublicImage(src?: string): src is string {
  if (!src) return false;
  return src.startsWith("/images/");
}
