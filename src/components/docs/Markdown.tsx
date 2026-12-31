import Link from "next/link";
import type { ReactNode } from "react";
import type { Token, Tokens } from "marked";
import { docsHref } from "@/lib/docs";
import { decode, headingId, plainText } from "@/lib/docs-content";
import { CopyCode } from "./CopyCode";
import { Figure } from "./Figures";

/** `the-map.md#large-projects` works on GitHub, and becomes the address of the page here. */
export function resolveLink(href: string): string {
  const [, slug, hash = ""] = /^([a-z-]+)\.md(#.*)?$/.exec(href) ?? [];
  return slug ? docsHref(slug) + hash : href;
}

function Inline({ tokens }: { tokens: Token[] }): ReactNode {
  const out: ReactNode[] = [];
  for (let index = 0; index < tokens.length; index += 1) {
    const token = tokens[index];
    const inner = "tokens" in token && token.tokens ? <Inline tokens={token.tokens} /> : null;
    switch (token.type) {
      case "strong":
        out.push(<strong key={index}>{inner}</strong>);
        break;
      case "em":
        out.push(<em key={index}>{inner}</em>);
        break;
      case "codespan":
        out.push(<code key={index}>{token.text}</code>);
        break;
      case "link": {
        const href = resolveLink(token.href);
        out.push(
          href.startsWith("/") ? (
            <Link key={index} href={href}>
              {inner}
            </Link>
          ) : (
            <a key={index} href={href}>
              {inner}
            </a>
          ),
        );
        break;
      }
      case "html": {
        // Keys are the only HTML in the docs: <kbd>Ctrl</kbd>.
        const end = tokens.findIndex((other, at) => at > index && other.raw === "</kbd>");
        if (token.raw !== "<kbd>" || end < 0)
          throw new Error(`The docs cannot show ${token.raw}`);
        out.push(<kbd key={index}>{tokens.slice(index + 1, end).map(plainText).join("")}</kbd>);
        index = end;
        break;
      }
      default:
        out.push(inner ?? decode("text" in token ? token.text : token.raw));
    }
  }
  return out;
}

function Table({ header, rows }: Tokens.Table) {
  const isNumbered = rows.every(([cell]) => /^\d+$/.test(cell.text));
  const hasKeys = rows.some(([cell]) => cell.text.includes("<kbd>"));
  // A small screen shows the cells of a row below each other, so the third one and later need their name.
  const names = header.length > 2 && !isNumbered ? header.map(({ text }) => text) : [];
  return (
    <table className={isNumbered ? "numbered" : hasKeys ? "keys" : undefined}>
      <thead>
        <tr>
          {header.map(({ tokens }, index) => (
            <th key={index} scope="col">
              <Inline tokens={tokens} />
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, at) => (
          <tr key={at}>
            {row.map(({ tokens }, index) => (
              <td key={index} data-name={names[index] || undefined}>
                <Inline tokens={tokens} />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function Block({ token }: { token: Token }): ReactNode {
  switch (token.type) {
    case "space":
      return null;
    case "heading": {
      const id = headingId(plainText(token));
      const Name = token.depth === 2 ? "h2" : "h3";
      return (
        <Name id={id}>
          <a href={`#${id}`}>
            <Inline tokens={token.tokens ?? []} />
          </a>
        </Name>
      );
    }
    case "paragraph": {
      const [first] = token.tokens ?? [];
      if (first?.type === "image" && first.href.startsWith("figure:"))
        return <Figure name={first.href.slice("figure:".length)} caption={first.text} />;
      return (
        <p>
          <Inline tokens={token.tokens ?? []} />
        </p>
      );
    }
    case "text":
      return <Inline tokens={token.tokens ?? [token]} />;
    case "list": {
      const { ordered, items } = token as Tokens.List;
      const List = ordered ? "ol" : "ul";
      return (
        <List>
          {items.map((item, index) => (
            <li key={index}>
              <Markdown tokens={item.tokens} />
            </li>
          ))}
        </List>
      );
    }
    case "code":
      return (
        <div className="code">
          <div className="code-bar">
            <span>{token.lang}</span>
            <CopyCode code={token.text} />
          </div>
          <pre tabIndex={0}>
            <code>{token.text}</code>
          </pre>
        </div>
      );
    case "table":
      return <Table {...(token as Tokens.Table)} />;
    case "blockquote":
      return (
        <aside className="note">
          <Markdown tokens={token.tokens ?? []} />
        </aside>
      );
    default:
      throw new Error(`The docs cannot show ${token.type}: ${token.raw}`);
  }
}

export function Markdown({ tokens }: { tokens: Token[] }) {
  return tokens.map((token, index) => <Block key={index} token={token} />);
}
