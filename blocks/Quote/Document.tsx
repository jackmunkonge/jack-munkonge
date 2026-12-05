import { Text, View } from "@react-pdf/renderer";
import { colour, keepTogether, styles } from "@/lib/pdf/theme";
import type { DocumentProps } from "../types";

export function QuoteDocument({ block }: DocumentProps<"quote">) {
  return (
    <View style={[styles.block, { borderLeftWidth: 0.75, borderLeftColor: colour.rule, paddingLeft: 14 }]} wrap={!keepTogether(block.quote)}>
      <Text style={{ fontSize: 14, fontStyle: "italic" }}>{`“${block.quote}”`}</Text>
      <Text style={[styles.muted, { marginTop: 6 }]}>{[block.attribution, block.role].filter(Boolean).join(" · ")}</Text>
    </View>
  );
}
