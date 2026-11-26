"use client";

import type { ReactNode } from "react";

const INLINE_TOKEN_REGEX =
  /(\*\*_[^_*]+?_\*\*|\*\*\*[^*]+?\*\*\*|\*\*[^*]+?\*\*|`[^`]+?`|(?<!\w)_[^_]+?_(?!\w)|\*[^*]+?\*)/g;

/**
 * Strips stray or incomplete Markdown symbols (e.g., mid-stream **, _, #, `)
 * so raw control characters never appear in the AI Tutor chat UI.
 */
function stripStraySymbols(text: string): string {
  return text
    .replace(/\*{1,3}/g, "")
    .replace(/(^|\s)_+|_+(\s|$|[.,!?;:])/g, "$1$2")
    .replace(/`+/g, "")
    .replace(/^#{1,6}\s*/gm, "");
}

function renderInlineFormatting(line: string, keyPrefix: string): ReactNode[] {
  const parts: ReactNode[] = [];
  let lastIndex = 0;

  for (const match of line.matchAll(INLINE_TOKEN_REGEX)) {
    const index = match.index ?? 0;
    if (index > lastIndex) {
      parts.push(stripStraySymbols(line.slice(lastIndex, index)));
    }

    const token = match[0];
    const key = `${keyPrefix}-${index}`;

    if (
      (token.startsWith("**_") && token.endsWith("_**")) ||
      (token.startsWith("***") && token.endsWith("***"))
    ) {
      parts.push(
        <strong key={key} className="font-semibold italic text-ink">
          {token.slice(3, -3)}
        </strong>
      );
    } else if (token.startsWith("**") && token.endsWith("**")) {
      parts.push(
        <strong key={key} className="font-semibold text-ink">
          {token.slice(2, -2)}
        </strong>
      );
    } else if (token.startsWith("`") && token.endsWith("`")) {
      parts.push(
        <code
          key={key}
          className="rounded bg-sand px-1.5 py-0.5 font-mono text-xs text-crimson-dark"
        >
          {token.slice(1, -1)}
        </code>
      );
    } else if (
      (token.startsWith("_") && token.endsWith("_")) ||
      (token.startsWith("*") && token.endsWith("*"))
    ) {
      parts.push(
        <em key={key} className="italic text-teal">
          {token.slice(1, -1)}
        </em>
      );
    } else {
      parts.push(stripStraySymbols(token));
    }

    lastIndex = index + token.length;
  }

  if (lastIndex < line.length) {
    parts.push(stripStraySymbols(line.slice(lastIndex)));
  }

  return parts;
}

export function FormattedAIText({ text }: { text: string }) {
  const normalized = text.replace(/\r\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
  const blocks = normalized.split(/\n{2,}/);

  return (
    <div className="space-y-2.5 text-sm leading-relaxed text-ink">
      {blocks.map((block, blockIdx) => {
        const lines = block
          .split("\n")
          .map((l) => l.trimEnd())
          .filter((l) => l.trim().length > 0);

        if (lines.length === 0) return null;

        const isBulletList = lines.every((l) => /^\s*[-*•]\s+/.test(l));
        if (isBulletList) {
          return (
            <ul key={blockIdx} className="list-disc space-y-1 pl-4 text-ink/80">
              {lines.map((line, lineIdx) => {
                const content = line.replace(/^\s*[-*•]\s+/, "");
                return (
                  <li key={lineIdx}>
                    {renderInlineFormatting(content, `${blockIdx}-${lineIdx}`)}
                  </li>
                );
              })}
            </ul>
          );
        }

        const isNumberedList = lines.every((l) => /^\s*\d+\.\s+/.test(l));
        if (isNumberedList) {
          return (
            <ol
              key={blockIdx}
              className="list-decimal space-y-1 pl-4 text-ink/80"
            >
              {lines.map((line, lineIdx) => {
                const content = line.replace(/^\s*\d+\.\s+/, "");
                return (
                  <li key={lineIdx}>
                    {renderInlineFormatting(content, `${blockIdx}-${lineIdx}`)}
                  </li>
                );
              })}
            </ol>
          );
        }

        return (
          <div key={blockIdx} className="space-y-1.5">
            {lines.map((line, lineIdx) => {
              const headingMatch = line.match(/^#{1,4}\s+(.+)$/);
              if (headingMatch) {
                return (
                  <h4
                    key={lineIdx}
                    className="text-sm font-bold text-crimson"
                  >
                    {renderInlineFormatting(
                      headingMatch[1],
                      `${blockIdx}-${lineIdx}`
                    )}
                  </h4>
                );
              }

              const bulletMatch = line.match(/^\s*[-*•]\s+(.+)$/);
              if (bulletMatch) {
                return (
                  <p key={lineIdx} className="pl-3 text-ink/80">
                    •{" "}
                    {renderInlineFormatting(
                      bulletMatch[1],
                      `${blockIdx}-${lineIdx}`
                    )}
                  </p>
                );
              }

              return (
                <p key={lineIdx}>
                  {renderInlineFormatting(line, `${blockIdx}-${lineIdx}`)}
                </p>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}
