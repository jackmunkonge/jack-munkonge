import { View } from "@react-pdf/renderer";
import { Rows } from "@/lib/pdf/Rows";
import { Heading, styles } from "@/lib/pdf/theme";
import type { DocumentProps } from "../types";

export function SummaryDocument({ block }: DocumentProps<"summaryList"> | DocumentProps<"summaryColumns">) {
  return (
    <View style={styles.block}>
      <Heading>{block.heading}</Heading>
      <Rows rows={block.items.map((item) => ({ key: item.id, title: item.label, text: item.text }))} />
    </View>
  );
}
