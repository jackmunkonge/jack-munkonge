import { Text, View } from "@react-pdf/renderer";
import { Rows } from "@/lib/pdf/Rows";
import { Heading, styles } from "@/lib/pdf/theme";
import type { DocumentProps } from "../types";

export function StatsDocument({ block }: DocumentProps<"statsRow"> | DocumentProps<"statsSplit"> | DocumentProps<"statsSum">) {
  return (
    <View style={styles.block}>
      <Heading>{block.heading}</Heading>
      {"lead" in block && block.lead && <Text style={styles.statement}>{block.lead}</Text>}
      {"leadNote" in block && block.leadNote && <Text style={[styles.muted, { marginBottom: 8 }]}>{block.leadNote}</Text>}
      <Rows rows={block.stats.map((stat) => ({ key: stat.id, title: stat.label, aside: stat.figure, text: stat.text }))} />
      {block.takeaway && <Text style={[styles.bold, { marginTop: 8 }]}>{block.takeaway}</Text>}
      {/* One line each: a line break inside label text has no glyph in the mono face, and would fall back to an unembedded font. */}
      {block.sources?.split("\n").map((line, index) => (
        <Text key={index} style={[styles.label, { marginTop: index === 0 ? 8 : 2 }]}>
          {line}
        </Text>
      ))}
    </View>
  );
}
