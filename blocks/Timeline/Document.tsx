import { Text, View } from "@react-pdf/renderer";
import { Heading, keepTogether, styles } from "@/lib/pdf/theme";
import type { DocumentProps } from "../types";

export function TimelineDocument({ block }: DocumentProps<"timeline">) {
  return (
    <View style={styles.block}>
      <Heading>{block.heading}</Heading>
      {block.phases.map((phase, index) => (
        <View key={phase.id ?? index} style={styles.rule} wrap={!keepTogether(phase.name, phase.description)}>
          <View style={{ flexDirection: "row", justifyContent: "space-between", gap: 12 }}>
            <Text style={[styles.bold, { flex: 1 }]}>{phase.name}</Text>
            <Text style={[styles.muted, { maxWidth: 180 }]}>{phase.duration}</Text>
          </View>
          {phase.description && <Text>{phase.description}</Text>}
        </View>
      ))}
    </View>
  );
}
