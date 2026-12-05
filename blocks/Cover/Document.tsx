import { Text, View } from "@react-pdf/renderer";
import { styles } from "@/lib/pdf/theme";
import { formatDate } from "../../lib/format";
import type { DocumentProps } from "../types";

export function CoverDocument({ block, proposal }: DocumentProps<"cover">) {
  return (
    <View style={styles.block}>
      <Text style={styles.label}>Prepared for {block.clientName || proposal.clientName}</Text>
      <Text style={styles.title}>{block.title}</Text>
      {block.date && <Text style={[styles.muted, { marginTop: 8 }]}>{formatDate(block.date)}</Text>}
    </View>
  );
}
