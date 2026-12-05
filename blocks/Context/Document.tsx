import { View } from "@react-pdf/renderer";
import { RichText } from "@/lib/pdf/RichText";
import { Heading, styles } from "@/lib/pdf/theme";
import type { DocumentProps } from "../types";

export function ContextDocument({ block }: DocumentProps<"context">) {
  return (
    <View style={styles.block}>
      <Heading label={block.label || "Context"}>{block.heading}</Heading>
      <RichText data={block.body} />
    </View>
  );
}
