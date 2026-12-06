import { Text, View } from "@react-pdf/renderer";
import { Rows } from "@/lib/pdf/Rows";
import { styles } from "@/lib/pdf/theme";
import type { DocumentProps } from "../types";

export function ProblemDocument({ block }: DocumentProps<"problem">) {
  return (
    <View style={styles.block}>
      <View wrap={false} minPresenceAhead={70}>
        <Text style={styles.statement}>{`“${block.quote}”`}</Text>
        {block.attribution && <Text style={[styles.label, { marginTop: 6 }]}>{block.attribution}</Text>}
      </View>
      {Boolean(block.points?.length) && (
        <View style={{ marginTop: 12 }}>
          <Rows rows={block.points!.map((point) => ({ key: point.id, title: point.title, text: point.text }))} />
        </View>
      )}
    </View>
  );
}
