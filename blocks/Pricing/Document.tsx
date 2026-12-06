import { Text, View } from "@react-pdf/renderer";
import { Rows } from "@/lib/pdf/Rows";
import { Heading, styles } from "@/lib/pdf/theme";
import type { DocumentProps } from "../types";

export function PricingDocument({ block }: DocumentProps<"pricing">) {
  return (
    <View style={styles.block}>
      <Heading>{block.heading}</Heading>
      <Rows rows={block.options.map((option) => ({ key: option.id, title: option.name, aside: option.price, text: option.description }))} />
      {block.paymentNote && (
        <View style={{ marginTop: 10 }} wrap={false}>
          <Text style={styles.label}>{block.paymentHeading || "How you pay"}</Text>
          <Text>{block.paymentNote}</Text>
        </View>
      )}
    </View>
  );
}
