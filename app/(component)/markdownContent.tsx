import type { ReactNode } from "react";
import Image from "next/image";
import { getMediaPublicUrl } from "../modules/media";

const IMAGE_LINE = /^!\[([^\]]*)\]\(([^)]+)\)$/;
const HEADING_LINE = /^(#{1,6})\s+(.+)$/;
const UNORDERED_ITEM = /^[-*]\s+(.+)$/;
const ORDERED_ITEM = /^\d+\.\s+(.+)$/;
const INLINE_PATTERN =
  /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`|\[[^\]]+\]\((https?:\/\/[^)\s]+)\))/g;

type MarkdownContentProps = {
  markdown: string;
  className?: string;
};

export default function MarkdownContent({
  markdown,
  className,
}: MarkdownContentProps) {
  return <div className={className}>{parseBlocks(markdown)}</div>;
}

function parseBlocks(markdown: string) {
  const lines = markdown.replace(/\r\n?/g, "\n").split("\n");
  const blocks: ReactNode[] = [];
  let index = 0;
  let key = 0;

  while (index < lines.length) {
    const line = lines[index].trim();

    if (!line) {
      index += 1;
      continue;
    }

    const image = line.match(IMAGE_LINE);

    if (image) {
      const src = getMediaPublicUrl(image[2]) ?? image[2];

      blocks.push(
        <figure key={key++} className="my-6 overflow-hidden rounded-2xl">
          <Image
            src={src}
            alt={image[1]}
            width={1200}
            height={800}
            unoptimized
            className="h-auto w-full object-cover"
          />
          {image[1] ? (
            <figcaption className="paragraph mt-2 text-sm text-muted">
              {image[1]}
            </figcaption>
          ) : null}
        </figure>,
      );
      index += 1;
      continue;
    }

    const heading = line.match(HEADING_LINE);

    if (heading) {
      const content = renderInline(heading[2]);
      const isMajor = heading[1].length <= 2;

      blocks.push(
        isMajor ? (
          <h2 key={key++} className="head-3 mt-8 mb-3 first:mt-0">
            {content}
          </h2>
        ) : (
          <h3 key={key++} className="head-4 mt-6 mb-2 first:mt-0">
            {content}
          </h3>
        ),
      );
      index += 1;
      continue;
    }

    const isUnorderedItem = UNORDERED_ITEM.test(line);
    const isOrderedItem = ORDERED_ITEM.test(line);

    if (isUnorderedItem || isOrderedItem) {
      const itemPattern = isOrderedItem ? ORDERED_ITEM : UNORDERED_ITEM;
      const items: string[] = [];

      while (index < lines.length) {
        const match = lines[index].trim().match(itemPattern);

        if (!match) {
          break;
        }

        items.push(match[1]);
        index += 1;
      }

      const ListTag = isOrderedItem ? "ol" : "ul";

      blocks.push(
        <ListTag
          key={key++}
          className={`paragraph my-4 space-y-2 pl-6 ${
            isOrderedItem ? "list-decimal" : "list-disc"
          }`}
        >
          {items.map((item, itemIndex) => (
            <li key={itemIndex}>{renderInline(item)}</li>
          ))}
        </ListTag>,
      );
      continue;
    }

    if (line.startsWith(">")) {
      const quoteLines: string[] = [];

      while (index < lines.length && lines[index].trim().startsWith(">")) {
        quoteLines.push(lines[index].trim().replace(/^>\s?/, ""));
        index += 1;
      }

      blocks.push(
        <blockquote
          key={key++}
          className="paragraph my-4 border-l-2 border-button pl-4 italic"
        >
          {renderInline(quoteLines.join(" "))}
        </blockquote>,
      );
      continue;
    }

    const paragraphLines: string[] = [];

    while (index < lines.length) {
      const current = lines[index].trim();

      if (
        !current ||
        IMAGE_LINE.test(current) ||
        HEADING_LINE.test(current) ||
        UNORDERED_ITEM.test(current) ||
        ORDERED_ITEM.test(current) ||
        current.startsWith(">")
      ) {
        break;
      }

      paragraphLines.push(current);
      index += 1;
    }

    if (paragraphLines.length > 0) {
      blocks.push(
        <p
          key={key++}
          className="paragraph my-4 leading-relaxed first:mt-0 last:mb-0"
        >
          {renderInline(paragraphLines.join(" "))}
        </p>,
      );
    }
  }

  return blocks;
}

function renderInline(text: string) {
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let key = 0;
  let match: RegExpExecArray | null;

  INLINE_PATTERN.lastIndex = 0;

  while ((match = INLINE_PATTERN.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }

    const token = match[0];

    if (token.startsWith("**")) {
      nodes.push(
        <strong key={key++} className="font-semibold text-head">
          {token.slice(2, -2)}
        </strong>,
      );
    } else if (token.startsWith("`")) {
      nodes.push(
        <code key={key++} className="rounded bg-stone px-1.5 py-0.5 text-sm">
          {token.slice(1, -1)}
        </code>,
      );
    } else if (token.startsWith("[")) {
      nodes.push(
        <a
          key={key++}
          href={match[1]}
          target="_blank"
          rel="noreferrer"
          className="font-medium text-button underline underline-offset-4"
        >
          {token.slice(1, token.indexOf("]"))}
        </a>,
      );
    } else {
      nodes.push(<em key={key++}>{token.slice(1, -1)}</em>);
    }

    lastIndex = INLINE_PATTERN.lastIndex;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return nodes;
}
