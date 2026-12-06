import { Text, View } from "@react-pdf/renderer";
import { colour, Heading, keepTogether, styles } from "@/lib/pdf/theme";
import type { DocumentProps } from "../types";

export function ComparisonDocument({ block }: DocumentProps<"comparisonPanels"> | DocumentProps<"comparisonTable">) {
  const columns = { flex: 1 } as const;
  return (
    <View style={styles.block}>
      <Heading>{block.lead}</Heading>
      <View style={{ flexDirection: "row", gap: 12, paddingBottom: 4 }} wrap={false}>
        <Text style={[styles.label, { width: 90 }]}>{" "}</Text>
        <Text style={[styles.label, columns]}>{block.beforeLabel || "Before"}</Text>
        <Text style={[styles.label, columns]}>{block.afterLabel || "After"}</Text>
      </View>
      {block.rows.map((row, index) => (
        <View key={row.id ?? index} style={[styles.rule, { flexDirection: "row", gap: 12 }]} wrap={!keepTogether(row.before, row.after)}>
          <Text style={[styles.bold, { width: 90 }]}>{row.topic}</Text>
          <Text style={[columns, { color: colour.muted }]}>{row.before}</Text>
          <Text style={columns}>{row.after}</Text>
        </View>
      ))}
      {Boolean(block.excluded?.length) && (
        <Text style={[styles.muted, { marginTop: 8 }]}>
          {block.excludedLabel || "Not in v1"}: {block.excluded!.map((item) => item.text).join(", ")}
        </Text>
      )}
    </View>
  );
}
