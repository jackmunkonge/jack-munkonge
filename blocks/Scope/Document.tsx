import { Text, View } from "@react-pdf/renderer";
import { Rows } from "@/lib/pdf/Rows";
import { Heading, styles } from "@/lib/pdf/theme";
import type { DocumentProps } from "../types";

export function ScopeDocument({ block }: DocumentProps<"scope">) {
  return (
    <View style={styles.block}>
      <Heading label={block.label ?? undefined}>{block.heading}</Heading>
      {block.note && <Text style={[styles.muted, { marginBottom: 8 }]}>{block.note}</Text>}
      {Boolean(block.included?.length) && (
        <Text style={styles.paragraph}>
          {block.includedLabel || "Included"}: {block.included!.map((item) => item.text).join(", ")}
        </Text>
      )}
      {block.safeguardsLabel && <Text style={[styles.label, { marginTop: 6 }]}>{block.safeguardsLabel}</Text>}
      <Rows rows={block.safeguards.map((item) => ({ key: item.id, title: item.title, text: item.text }))} />
    </View>
  );
}
