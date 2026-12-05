import { Link, Text, View } from "@react-pdf/renderer";
import type { ReactNode } from "react";
import { NumberedItem, styles } from "./theme";

interface Node {
  type: string;
  text?: string;
  format?: number | string;
  tag?: string;
  listType?: string;
  fields?: { url?: string };
  children?: Node[];
}

// Lexical stores text styles as bits.
const BOLD = 1;
const ITALIC = 2;
const STRIKETHROUGH = 4;
const UNDERLINE = 8;

function inline(node: Node, key: number): ReactNode {
  if (node.type === "linebreak") return "\n";
  if (node.type === "tab") return "    ";
  if (node.type === "link" || node.type === "autolink") {
    const url = node.fields?.url;
    const content = node.children?.map(inline);
    if (!url || !/^(https?:|mailto:)/.test(url)) return <Text key={key}>{content}</Text>;
    const shown = url.replace(/^mailto:/, "");
    const text = (node.children ?? []).map((child) => child.text ?? "").join("");
    return (
      <Text key={key}>
        <Link src={url} style={styles.link}>
          {content}
        </Link>
        {/* Written out, because paper cannot be clicked. */}
        {text !== shown && ` (${shown})`}
      </Text>
    );
  }
  if (node.text === undefined) return <Text key={key}>{node.children?.map(inline)}</Text>;
  const format = typeof node.format === "number" ? node.format : 0;
  return (
    <Text
      key={key}
      style={{
        fontWeight: format & BOLD ? 700 : undefined,
        fontStyle: format & ITALIC ? "italic" : undefined,
        textDecoration: format & STRIKETHROUGH ? "line-through" : format & UNDERLINE ? "underline" : undefined,
      }}
    >
      {node.text}
    </Text>
  );
}

function block(node: Node, key: number): ReactNode {
  const children = node.children ?? [];
  if (node.type === "list") {
    return (
      <View key={key}>
        {children.map((item, index) => {
          const nested = (item.children ?? []).filter((child) => child.type === "list");
          const own = (item.children ?? []).filter((child) => child.type !== "list");
          return (
            <View key={index}>
              {own.length > 0 &&
                (node.listType === "number" ? (
                  <NumberedItem number={index + 1} keep={false}>
                    <Text>{own.map(inline)}</Text>
                  </NumberedItem>
                ) : (
                  <View style={{ flexDirection: "row", marginBottom: 8 }}>
                    <Text style={{ width: 22 }}>•</Text>
                    <Text style={{ flex: 1 }}>{own.map(inline)}</Text>
                  </View>
                ))}
              <View style={{ marginLeft: 22 }}>{nested.map(block)}</View>
            </View>
          );
        })}
      </View>
    );
  }
  if (node.type === "horizontalrule") return <View key={key} style={styles.rule} />;
  if (node.type === "heading") {
    return (
      <Text key={key} style={[styles.bold, styles.paragraph]} minPresenceAhead={40}>
        {children.map(inline)}
      </Text>
    );
  }
  return (
    <Text key={key} style={node.type === "quote" ? [styles.paragraph, styles.muted] : styles.paragraph}>
      {children.map(inline)}
    </Text>
  );
}

export function RichText({ data }: { data: { root: { children: unknown[] } } }) {
  return <View>{(data.root.children as Node[]).map(block)}</View>;
}
