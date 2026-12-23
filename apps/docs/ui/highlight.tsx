import { codeToHtml } from "shiki";

/** Coloured while the site is built, so nothing extra is sent to the browser. */
export async function Highlight({ code, lang = "tsx" }: { code: string; lang?: "tsx" | "css" | "json" | "bash" | "text" }) {
  const html = await codeToHtml(code, {
    lang,
    themes: { light: "github-light-high-contrast", dark: "github-dark-high-contrast" },
    defaultColor: false,
  });
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
