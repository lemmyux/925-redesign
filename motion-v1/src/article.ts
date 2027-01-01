// Fills the article page design (blog-ai-product-design-from-4000.html) with any other article.
// The text comes from public/articles/<slug>.json, made by prototype/tools/import-blog-articles.py.
const BASE = import.meta.env.BASE_URL;

type Block = ["p" | "h2" | "h3" | "h4" | "pre" | "quote", string] | ["ul" | "ol", string[]] | ["table", string[][]];
type Article = { author?: string; updated?: string; read: number; blocks: Block[] };
export type Card = { title: string; slug: string; date: string; cover: string };

const q = (root: ParentNode, sel: string) => root.querySelector<HTMLElement>(sel)!;
const el = (html: string) => {
  const t = document.createElement("template");
  t.innerHTML = html.trim();
  return t.content.firstElementChild as HTMLElement;
};
const plain = (html: string) => (el(`<p>${html}</p>`).textContent ?? "").replace(/\s+/g, " ").trim();
const name = (html: string) => plain(html).replace(/"/g, "'").slice(0, 48);

const SANS = "font-family:'Instrument Sans';";
const SERIF = "font-family:'Instrument Serif';font-weight:400;";
const TEXT = `${SANS}font-size:16px;font-weight:400;line-height:1.6;letter-spacing:-0.01em;color:rgba(252,252,252,0.8);`;
const COLUMN = "width:640px;flex-shrink:0;text-align:left;white-space:pre-wrap;";
const FILL = "flex:1 1 0;min-width:0;text-align:left;white-space:pre-wrap;";
const STACK = "flex-shrink:0;display:flex;flex-direction:column;align-items:flex-start;";

/** Bold, italic and links, in the design's own looks. */
const inline = (html: string) =>
  html
    .replace(/<b>/g, '<span style="font-weight:500;color:#fcfcfc;">')
    .replace(/<i>/g, '<span style="font-style:italic;">')
    .replace(/<\/[bi]>/g, "</span>")
    .replace(/<code>/g, '<code class="bl-code">')
    .replace(/<a href="([^"]*)">/g, (_, href: string) => {
      if (href.startsWith("#to:")) return `<a class="bl-link" href="#${href.slice(4)}" data-to="${href.slice(4)}">`;
      const out = /^https?:/.test(href);
      return `<a class="bl-link" href="${href}"${out ? ' target="_blank" rel="noopener"' : ""} data-href="${href}">`;
    });

const para = (html: string, style = TEXT) => el(`<p data-name="${name(html)}" style="${COLUMN}${style}">${inline(html)}</p>`);
const square = `<div class="f" data-name="Marker" style="${STACK}padding:10px 0 0 0;"><div class="f" data-name="Red square" style="width:6px;height:6px;flex-shrink:0;background:#e11438;"></div></div>`;
const bullet = (html: string) =>
  el(`<div class="f" data-name="Item" style="flex-shrink:0;align-self:stretch;display:flex;align-items:flex-start;column-gap:16px;">${square}<p data-name="${name(html)}" style="${FILL}${TEXT}">${inline(html)}</p></div>`);
const step = (html: string, i: number) =>
  el(`<div class="f" data-name="Item" style="flex-shrink:0;align-self:stretch;display:flex;align-items:flex-start;column-gap:16px;"><p data-name="${i + 1}" style="min-width:32px;flex-shrink:0;text-align:left;font-family:'Doto';font-size:40px;font-weight:600;line-height:1;letter-spacing:-0.04em;color:#e11438;">${i + 1}</p><p data-name="${name(html)}" style="${FILL}${TEXT}">${inline(html)}</p></div>`);
const list = (kind: "ul" | "ol", items: string[]) => {
  const box = el(`<div class="f" data-name="${kind === "ol" ? "Steps" : "List"}" style="width:640px;${STACK}row-gap:${kind === "ol" ? 24 : 16}px;padding:8px 0;"></div>`);
  box.append(...items.map(kind === "ol" ? step : bullet));
  return box;
};
const redRule = (html: string, style = TEXT) =>
  el(`<div class="f" data-name="Quick answer" style="width:640px;${STACK}padding:4px 0 4px 26px;box-shadow:inset 2px 0 0 0 #e11438;"><p data-name="${name(html)}" style="flex-shrink:0;align-self:stretch;text-align:left;white-space:pre-wrap;${style}">${inline(html)}</p></div>`);
const pullQuote = (html: string) =>
  el(`<div class="f" data-name="Pull quote" style="width:860px;${STACK}align-items:center;padding:40px 0;"><h3 data-name="${name(html)}" style="flex-shrink:0;align-self:stretch;text-align:center;white-space:pre-wrap;${SERIF}font-size:48px;line-height:1.1;letter-spacing:-0.04em;color:#fcfcfc;">${plain(html).replace(/&/g, "&amp;").replace(/</g, "&lt;")}</h3></div>`);

const table = (rows: string[][]) => {
  const count = Math.max(...rows.map((r) => r.length));
  // Longer columns get more room; a table with many columns scrolls sideways.
  const need = Array.from({ length: count }, (_, i) => {
    const longest = Math.max(...rows.map((r) => plain(r[i] ?? "").length));
    return Math.min(280, Math.max(140, 90 + longest * 2.4));
  });
  const sum = need.reduce((a, b) => a + b, 0);
  const width = Math.max(count > 2 ? 860 : 640, Math.round(sum));
  const cell = (html: string, i: number, head: boolean) => {
    const look = head
      ? `${SANS}font-size:12px;font-weight:500;line-height:1.33;letter-spacing:0.04em;text-transform:uppercase;color:#ababab;`
      : i
        ? `${SANS}font-size:14px;font-weight:400;line-height:1.5;color:rgba(252,252,252,0.8);`
        : `${SANS}font-size:16px;font-weight:500;line-height:1.6;letter-spacing:-0.01em;color:#fcfcfc;`;
    return `<div class="f" data-name="Cell" role="${head ? "columnheader" : "cell"}" style="width:${((need[i] / sum) * 100).toFixed(3)}%;${STACK}padding:16px 16px 16px 20px;"><p data-name="${name(html)}" style="flex-shrink:0;align-self:stretch;text-align:left;white-space:pre-wrap;${look}">${inline(html)}</p></div>`;
  };
  return el(
    `<div class="f" data-name="Table" role="table" style="width:${width}px;${STACK}padding:1px;border-radius:14px;box-shadow:inset 0 0 0 1px rgba(252,252,252,0.1);overflow:hidden;">${rows
      .map(
        (r, n) =>
          `<div class="f" data-name="Row" role="row" style="flex-shrink:0;align-self:stretch;display:flex;align-items:flex-start;${n ? "padding:1px 0 0 0;box-shadow:inset 0 1px 0 0 rgba(252,252,252,0.1);" : "background:rgba(252,252,252,0.08);"}">${Array.from({ length: count }, (_, i) => cell(r[i] ?? "", i, !n)).join("")}</div>`,
      )
      .join("")}</div>`,
  );
};

const section = (title: string) => {
  const s = el(`<div class="f" data-name="Section · ${name(title)}" style="width:1140px;${STACK}align-items:center;row-gap:24px;"></div>`);
  s.append(el(`<h3 data-name="${name(title)}" style="${COLUMN}${SERIF}font-size:48px;line-height:1.1;letter-spacing:-0.04em;color:#fcfcfc;">${plain(title).replace(/&/g, "&amp;").replace(/</g, "&lt;")}</h3>`));
  return s;
};
const isFaq = (title: string) => /\bFAQs?\b|frequently asked|most common questions/i.test(plain(title));

/** The title keeps the design's red italic part: what follows the colon, or the last words. */
function dressTitle(h: HTMLElement, title: string) {
  const [, body, year] = title.match(/^(.*?)(\s*\(\d{4}\)|\s+(?:in\s+)?\d{4})?$/)!;
  const colon = body.indexOf(": ");
  const comma = body.lastIndexOf(", ");
  const words = body.split(" ");
  let from = Math.max(1, words.length - 2);
  while (from > 1 && /^(and|or|of|for|the|a|an|in|to|by|vs\.?|with|&|that|your|you)$/i.test(words[from])) from--;
  const cut =
    colon > 0 ? colon + 2 : comma > 0 && /^(?!and |or )[^()]*$/i.test(body.slice(comma + 2)) && body.slice(comma + 2).split(" ").length <= 5 ? comma + 2 : words.slice(0, from).join(" ").length + 1;
  const red = q(h, "span").cloneNode() as HTMLElement;
  red.textContent = body.slice(cut);
  h.dataset.name = title.slice(0, 40).replace(/"/g, "'");
  h.replaceChildren(body.slice(0, cut), red, year ?? "");
}

export function fillArticle(template: string, post: Card, data: Article, more: Card[]) {
  const page = document.createElement("div");
  page.innerHTML = template;

  // Header
  const head = q(page, '[data-name="Title + details"]');
  dressTitle(q(head, "h2"), post.title);
  const detail = (key: string, value?: string) => {
    const box = q(head, `[data-name="${key}"]`);
    if (!value) return box.remove();
    const p = box.lastElementChild as HTMLElement;
    p.textContent = p.dataset.name = value;
  };
  detail("Category", data.updated);
  detail("Date", post.date);
  detail("Read", `${data.read} min`);
  if (!data.author) {
    // The live blog signs these articles with the studio's name.
    q(head, '[data-name^="Photo"]').remove();
    q(head, '[data-name="Name"] > p').textContent = "925studios";
  }
  const picture = q(page, '[data-name="Cover + red strip"] > [data-name^="Image"]');
  picture.dataset.name = "Image · Cover";
  picture.style.background = `url(${post.cover}) center/cover no-repeat`;
  picture.classList.add("bl-cover");
  const ratio = /svc-/.test(post.cover) ? "10 / 7" : /4f315454/.test(post.cover) ? "3 / 1" : "4 / 3";
  picture.style.height = "auto";
  picture.style.aspectRatio = ratio;

  // Article
  const body = q(page, '[data-name="02 Article"]');
  const share = q(body, '[data-name="Share (sticky)"]');
  const question = q(body, '[data-name="Question"]').nextElementSibling!.nextElementSibling as HTMLElement; // a closed one
  const line = q(body, '[data-name="FAQ list"] > [data-name="Line"]');
  const intro = q(body, '[data-name="Intro"]').cloneNode() as HTMLElement;
  const parts: HTMLElement[] = [intro];
  let into = intro;
  let faq: HTMLElement | null = null;
  let answer: HTMLElement | null = null;
  let lead = 0;
  let quoted = false;
  const blocks = data.blocks;
  blocks.forEach(([kind, value], i) => {
    if (kind === "h2") {
      into = section(value as string);
      parts.push(into);
      answer = null;
      faq = isFaq(value as string) && blocks[i + 1]?.[0] === "h3" ? el(`<div class="f" data-name="FAQ list" style="width:640px;${STACK}"></div>`) : null;
      if (faq) {
        faq.append(line.cloneNode());
        into.append(faq);
      }
      return;
    }
    if (faq && kind === "h3") {
      const item = question.cloneNode(true) as HTMLElement;
      const ask = q(item, '[data-name="Top"] > p');
      ask.textContent = plain(value as string);
      ask.dataset.name = name(value as string);
      answer = q(item, ":scope > p");
      answer.textContent = "";
      faq.append(item, line.cloneNode());
      return;
    }
    if (faq && answer && (kind === "p" || kind === "ul" || kind === "ol")) {
      const texts = Array.isArray(value) ? (value as string[]).map((v, n) => `${kind === "ol" ? `${n + 1}.` : "•"} ${v}`) : [value as string];
      texts.forEach((t) => {
        answer!.innerHTML += (answer!.innerHTML ? "<br>" : "") + inline(t);
      });
      return;
    }
    if (faq) {
      // Anything else closes the question list and carries on below it.
      faq = null;
    }
    switch (kind) {
      case "p": {
        const html = value as string;
        const text = plain(html);
        const next = blocks[i + 1];
        if (/^TL;?DR:?$/i.test(text) && next?.[0] === "ul") {
          const card = el(`<div class="f" data-name="TL;DR" style="width:640px;${STACK}row-gap:24px;padding:33px;background:rgba(252,252,252,0.06);border-radius:14px;box-shadow:inset 0 0 0 1px rgba(252,252,252,0.1);"><p data-name="TL;DR" style="flex-shrink:0;text-align:left;${SANS}font-size:24px;font-weight:500;line-height:1.2;letter-spacing:-0.01em;color:#e11438;">TL;DR</p></div>`);
          card.append(...(next[1] as string[]).map(bullet));
          into.append(card);
        } else if (/^Quick answer:/i.test(text)) into.append(redRule(html));
        else if (into === intro && lead < 2) {
          lead++;
          into.append(para(html, `${SANS}font-size:20px;font-weight:400;line-height:1.5;letter-spacing:-0.01em;color:#fcfcfc;`));
        } else into.append(para(html));
        break;
      }
      case "h3":
      case "h4":
        into.append(el(`<h4 data-name="${name(value as string)}" style="${COLUMN}padding-top:16px;${SANS}font-size:${kind === "h3" ? 24 : 20}px;font-weight:500;line-height:1.2;letter-spacing:-0.01em;color:#fcfcfc;">${inline(value as string).replace(/<\/?span[^>]*>/g, "")}</h4>`));
        break;
      case "ul":
      case "ol": {
        const before = blocks[i - 1];
        if (kind === "ul" && before?.[0] === "p" && /^TL;?DR:?$/i.test(plain(before[1] as string))) break;
        into.append(list(kind, value as string[]));
        break;
      }
      case "quote": {
        const big = !quoted && plain(value as string).length <= 180 && !/^(practical rule|rule|tip|note)\b/i.test(plain(value as string));
        quoted ||= big;
        into.append(big ? pullQuote(value as string) : redRule(value as string));
        break;
      }
      case "table":
        into.append(table(value as string[][]));
        break;
      case "pre":
        into.append(el(`<pre class="bl-pre" data-name="Code" style="width:640px;flex-shrink:0;">${value as string}</pre>`));
    }
  });
  if (!intro.children.length) parts.shift();
  body.replaceChildren(...parts, share);

  // Keep reading
  const cards = [...q(page, '[data-name="Keep reading"] [data-name="Cards"]').children] as HTMLElement[];
  cards.forEach((card, i) => {
    const m = more[i];
    if (!m) return card.remove();
    card.dataset.name = `Article · ${m.title}`;
    q(card, '[data-name="Cover"]').style.backgroundImage = `url(${m.cover})`;
    const [date, title] = card.querySelectorAll<HTMLElement>('[data-name="Copy"] > p');
    date.textContent = m.date;
    title.textContent = m.title;
  });
  return page.innerHTML;
}

export const loadArticle = async (slug: string): Promise<Article> => {
  const r = await fetch(`${BASE}articles/${slug}.json`);
  if (!r.ok) throw new Error(`No article ${slug}`);
  return r.json();
};
