import { Text, View } from "@react-pdf/renderer";
import { colour, Heading, keepTogether, styles } from "@/lib/pdf/theme";
import { formatMoney, total } from "../../lib/format";
import type { DocumentProps } from "../types";

const row = { flexDirection: "row", gap: 12 } as const;
const amount = { width: 130, textAlign: "right" } as const;

export function InvestmentDocument({ block }: DocumentProps<"investment">) {
  return (
    <View style={styles.block}>
      <Heading>{block.heading}</Heading>
      {block.items.map((item, index) => (
        <View key={item.id ?? index} style={[styles.rule, row]} wrap={!keepTogether(item.label, item.description)}>
          <View style={{ flex: 1 }}>
            <Text>{item.label}</Text>
            {item.description && <Text style={styles.muted}>{item.description}</Text>}
          </View>
          <Text style={amount}>{formatMoney(item.amount, block.currency)}</Text>
        </View>
      ))}
      <View style={[styles.rule, row, { borderTopColor: colour.ink, borderBottomWidth: 0.75, borderBottomColor: colour.ink }]} wrap={false}>
        <Text style={[styles.bold, { flex: 1 }]}>Total</Text>
        <Text style={[amount, styles.bold]}>{formatMoney(total(block.items), block.currency)}</Text>
      </View>
      {block.note && <Text style={[styles.muted, { marginTop: 8 }]}>{block.note}</Text>}
    </View>
  );
}
