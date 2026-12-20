export function sitePath(path = "") {
  const cleanPath = path.replace(/^\/+/, "");
  return `${import.meta.env.BASE_URL}${cleanPath}`;
}

export function walkPath(lang: "nl" | "en", walkId: string) {
  return sitePath(`${lang === "en" ? "en/" : ""}${walkId}/`);
}
