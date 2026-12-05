import { Text, View } from "@react-pdf/renderer";
import { keepTogether, styles } from "@/lib/pdf/theme";
import type { DocumentProps } from "../types";

export function StatementDocument({ block }: DocumentProps<"statement">) {
  return (
    <View style={styles.block} wrap={!keepTogether(block.sentence)}>
      <Text style={styles.statement}>{block.sentence}</Text>
    </View>
  );
}
