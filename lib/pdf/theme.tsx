import { Font, StyleSheet, Text, View } from "@react-pdf/renderer";
import path from "node:path";
import type { ReactNode } from "react";

// The fonts are part of the repository and embedded in every file, so no reader's machine supplies them.
// `next.config.ts` ships this folder with the route that draws the PDF.
const font = (file: string) => path.join(process.cwd(), "lib/pdf/fonts", file);

Font.register({
  family: "Body",
  fonts: [
    { src: font("SourceSerif4_400Regular.ttf") },
    { src: font("SourceSerif4_400Regular_Italic.ttf"), fontStyle: "italic" },
    { src: font("SourceSerif4_700Bold.ttf"), fontWeight: 700 },
    { src: font("SourceSerif4_700Bold_Italic.ttf"), fontWeight: 700, fontStyle: "italic" },
  ],
});
Font.register({ family: "Display", src: font("InstrumentSerif_400Regular.ttf") });
Font.register({ family: "Label", src: font("InterTight_500Medium.ttf") });
// Words are not hyphenated. Very long ones, such as addresses, are still allowed to break.
Font.registerHyphenationCallback((word) => (word.length > 30 ? (word.match(/.{1,15}/g) ?? [word]) : [word]));

/** A4 with 18mm margins, in points. */
export const PAGE_MARGIN = 51;
export const CONTENT_WIDTH = 595.28 - PAGE_MARGIN * 2;

export const colour = { ink: "#141414", muted: "#68645c", rule: "#d9d5cc" };
// The body face covers more alphabets than the display face, so it stands in for missing letters.
const display = ["Display", "Body"];

export const styles = StyleSheet.create({
  page: { paddingTop: PAGE_MARGIN, paddingHorizontal: PAGE_MARGIN, paddingBottom: PAGE_MARGIN + 14, fontFamily: "Body", fontSize: 11, lineHeight: 1.5, color: colour.ink },
  block: { marginTop: 30 },
  label: { fontFamily: ["Label", "Body"], fontSize: 8, letterSpacing: 1, textTransform: "uppercase", color: colour.muted },
  title: { fontFamily: display, fontSize: 42, lineHeight: 1.05, marginTop: 8 },
  heading: { fontFamily: display, fontSize: 24, lineHeight: 1.15, marginTop: 4, marginBottom: 10 },
  statement: { fontFamily: display, fontSize: 24, lineHeight: 1.2 },
  bold: { fontWeight: 700 },
  muted: { color: colour.muted },
  paragraph: { marginBottom: 8 },
  link: { color: colour.ink, textDecoration: "underline" },
  rule: { borderTopWidth: 0.75, borderTopColor: colour.rule, paddingVertical: 8 },
});

/**
 * Whether a piece is short enough to be kept on one page. Anything larger must be free to run on: a piece
 * taller than a page that may not break would be cut off.
 */
export function keepTogether(...texts: (string | null | undefined)[]) {
  const weight = texts.reduce((sum, text) => sum + (text ? text.length + 80 * text.split("\n").length : 0), 0);
  return weight < 1200;
}

/** A heading that is never left alone at the foot of a page. */
export function Heading({ label, children }: { label?: string; children: ReactNode }) {
  return (
    <View minPresenceAhead={70} wrap={false}>
      {label && <Text style={styles.label}>{label}</Text>}
      <Text style={styles.heading}>{children}</Text>
    </View>
  );
}

export function NumberedItem({ number, children, keep }: { number: number; children: ReactNode; keep: boolean }) {
  return (
    <View style={{ flexDirection: "row", marginBottom: 8 }} wrap={!keep}>
      <Text style={{ width: 22 }}>{number}.</Text>
      <View style={{ flex: 1 }}>{children}</View>
    </View>
  );
}
