import { Text, View } from "@react-pdf/renderer";
import { Rows } from "@/lib/pdf/Rows";
import { styles } from "@/lib/pdf/theme";
import type { DocumentProps } from "../types";

export function HighlightsDocument({ block }: DocumentProps<"highlights">) {
  return (
    <View style={styles.block}>
      <View wrap={false} minPresenceAhead={70}>
        {block.label && <Text style={styles.label}>{block.label}</Text>}
        <Text style={styles.statement}>{block.headline}</Text>
      </View>
      {Boolean(block.cards?.length) && (
        <View style={{ marginTop: 10 }}>
          <Rows rows={block.cards!.map((card) => ({ key: card.id, title: card.label, aside: card.figure, text: card.text }))} />
        </View>
      )}
    </View>
  );
}
