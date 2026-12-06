import { View } from "@react-pdf/renderer";
import { Rows } from "@/lib/pdf/Rows";
import { Heading, styles } from "@/lib/pdf/theme";
import type { DocumentProps } from "../types";

export function FaqDocument({ block }: DocumentProps<"faq">) {
  return (
    <View style={styles.block}>
      <Heading label={block.label ?? undefined}>{block.heading}</Heading>
      <Rows rows={block.items.map((item) => ({ key: item.id, title: item.question, text: item.answer }))} />
    </View>
  );
}
