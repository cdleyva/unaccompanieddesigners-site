import type { ReactNode } from "react";
import { withBase } from "@/lib/base-url";

/**
 * A deliberately small Markdown renderer.
 *
 * It exists so legal copy can live as plain Markdown — byte-identical to the
 * source documents and to the text shipped inside the mobile app — rather than
 * being re-typed as JSX, where a dropped clause would be invisible. It handles
 * only what those documents actually use: headings, paragraphs, lists, tables,
 * rules, blockquotes, and inline bold / italic / code / links.
 *
 * It is not a general-purpose Markdown engine and should not grow into one. If
 * a document needs something this does not support, prefer changing the
 * document.
 */

let keySeed = 0;
const nextKey = () => `md-${keySeed++}`;

/** Inline: **bold**, *italic*, `code`, [text](href). */
function inline(text: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  const pattern = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;
  let last = 0;
  let m: RegExpExecArray | null;

  while ((m = pattern.exec(text)) !== null) {
    if (m.index > last) nodes.push(text.slice(last, m.index));
    const token = m[0];

    if (token.startsWith("**")) {
      nodes.push(
        <strong key={nextKey()} className="font-semibold text-foreground">
          {token.slice(2, -2)}
        </strong>,
      );
    } else if (token.startsWith("`")) {
      nodes.push(
        <code key={nextKey()} className="rounded bg-secondary px-1.5 py-0.5 text-[13px]">
          {token.slice(1, -1)}
        </code>,
      );
    } else if (token.startsWith("[")) {
      const label = token.slice(1, token.indexOf("]"));
      const href = token.slice(token.indexOf("](") + 2, -1);
      const external = /^https?:/.test(href);
      nodes.push(
        <a
          key={nextKey()}
          href={withBase(href)}
          className="text-primary underline underline-offset-2 hover:text-primary-hover"
          {...(external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
        >
          {label}
        </a>,
      );
    } else {
      nodes.push(
        <em key={nextKey()} className="italic">
          {token.slice(1, -1)}
        </em>,
      );
    }
    last = m.index + token.length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

const isTableRow = (l: string) => l.trim().startsWith("|") && l.trim().endsWith("|");
const splitRow = (l: string) =>
  l.trim().slice(1, -1).split("|").map((c) => c.trim());

export function Markdown({ source }: { source: string }) {
  const lines = source.replace(/\r\n/g, "\n").split("\n");
  const out: ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (trimmed === "") {
      i++;
      continue;
    }

    // Horizontal rule
    if (/^-{3,}$/.test(trimmed)) {
      out.push(<hr key={nextKey()} className="my-8 border-border" />);
      i++;
      continue;
    }

    // Headings. The page chrome renders the document title, so h1 is skipped.
    const heading = /^(#{1,4})\s+(.*)$/.exec(trimmed);
    if (heading) {
      const level = heading[1].length;
      const body = heading[2];
      if (level === 1) {
        i++;
        continue;
      }
      if (level === 2) {
        out.push(
          <h2 key={nextKey()} className="mt-10 mb-3 text-xl text-foreground">
            {inline(body)}
          </h2>,
        );
      } else {
        out.push(
          <h3 key={nextKey()} className="mt-7 mb-2 text-base font-semibold text-foreground">
            {inline(body)}
          </h3>,
        );
      }
      i++;
      continue;
    }

    // Blockquote
    if (trimmed.startsWith(">")) {
      const buf: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith(">")) {
        buf.push(lines[i].trim().replace(/^>\s?/, ""));
        i++;
      }
      out.push(
        <blockquote
          key={nextKey()}
          className="border-l-2 border-primary/50 bg-card/50 py-3 pl-4 text-muted-foreground"
        >
          {inline(buf.join(" "))}
        </blockquote>,
      );
      continue;
    }

    // Table
    if (isTableRow(line) && i + 1 < lines.length && /^\|[\s:|-]+\|$/.test(lines[i + 1].trim())) {
      const header = splitRow(lines[i]);
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && isTableRow(lines[i])) {
        rows.push(splitRow(lines[i]));
        i++;
      }
      out.push(
        <div key={nextKey()} className="my-6 overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border">
                {header.map((cell) => (
                  <th key={nextKey()} className="py-2 pr-4 font-semibold text-foreground">
                    {inline(cell)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={nextKey()} className="border-b border-border/60 align-top">
                  {row.map((cell) => (
                    <td key={nextKey()} className="py-2 pr-4 text-muted-foreground">
                      {inline(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>,
      );
      continue;
    }

    // Unordered list
    if (/^[-*]\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*]\s+/, ""));
        i++;
      }
      out.push(
        <ul key={nextKey()} className="my-4 list-disc space-y-2 pl-6 marker:text-primary">
          {items.map((it) => (
            <li key={nextKey()}>{inline(it)}</li>
          ))}
        </ul>,
      );
      continue;
    }

    // Ordered list
    if (/^\d+\.\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ""));
        i++;
      }
      out.push(
        <ol key={nextKey()} className="my-4 list-decimal space-y-2 pl-6 marker:text-primary">
          {items.map((it) => (
            <li key={nextKey()}>{inline(it)}</li>
          ))}
        </ol>,
      );
      continue;
    }

    // Paragraph — consecutive non-blank lines that start no other block
    const buf: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() !== "" &&
      !/^(#{1,4}\s|[-*]\s|\d+\.\s|>|-{3,}$)/.test(lines[i].trim()) &&
      !isTableRow(lines[i])
    ) {
      buf.push(lines[i].trim());
      i++;
    }
    out.push(
      <p key={nextKey()} className="my-4">
        {inline(buf.join(" "))}
      </p>,
    );
  }

  return <div className="text-[15px] leading-relaxed text-foreground">{out}</div>;
}
