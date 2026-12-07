import { Marked } from "marked";
import markedFootnote from "marked-footnote";

// The arrow of a footnote's back link. The arrow character shows as an emoji on some phones,
// so each back link draws the same arrow as an SVG.
const BACKREF_ICON =
  '<svg class="footnote-backref-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
  'stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
  '<path d="M20 20v-7a4 4 0 0 0-4-4H4"/><path d="m9 14-5-5 5-5"/></svg>';

function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/<[^>]*>/g, "")
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .trim()
    .replace(/\s+/g, "-");
}

/**
 * Renders markdown to HTML at build time, giving every heading an id. [^1] footnotes become a
 * numbered list at the end, with a link back to each reference.
 */
export function renderMarkdown(source: string) {
  const used = new Set<string>();

  const marked = new Marked(markedFootnote(), {
    gfm: true,
    renderer: {
      heading({ tokens, depth }) {
        const html = this.parser.parseInline(tokens);
        const text = html.replace(/<[^>]*>/g, "");
        let id = slugify(text) || "section";
        for (let n = 2; used.has(id); n++) id = `${slugify(text) || "section"}-${n}`;
        used.add(id);
        return `<h${depth} id="${id}">${html}</h${depth}>\n`;
      },
    },
  });

  return { html: marked.parse(source, { async: false }).replaceAll("\u21A9", BACKREF_ICON) };
}
