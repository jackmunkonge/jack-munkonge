import { Text, View } from "@react-pdf/renderer";
import { Rows } from "@/lib/pdf/Rows";
import { Heading, styles } from "@/lib/pdf/theme";
import type { DocumentProps } from "../types";

export function TimelineScheduleDocument({ block }: DocumentProps<"timelineGantt"> | DocumentProps<"timelineBands">) {
  return (
    <View style={styles.block}>
      <Heading>{block.heading}</Heading>
      <Rows rows={block.phases.map((phase) => ({ key: phase.id, title: phase.name, aside: phase.duration }))} />
      {block.notes?.map((note, index) => (
        <Text key={note.id ?? index} style={[styles.muted, { marginTop: index === 0 ? 8 : 2 }]}>
          {note.text}
        </Text>
      ))}
    </View>
  );
}
