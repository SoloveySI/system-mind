// Берёт цвет из CSS-переменной (например, --accent), чтобы графики следовали палитре сайта
export function cssVar(name: string, fallback: string): string {
  if (typeof document === "undefined") return fallback;
  const value = getComputedStyle(document.documentElement)
    .getPropertyValue(name)
    .trim();
  return value || fallback;
}
