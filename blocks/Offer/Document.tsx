import { Text, View } from "@react-pdf/renderer";
import { FittedImage } from "@/lib/pdf/PdfImage";
import { Rows } from "@/lib/pdf/Rows";
import { Heading, styles } from "@/lib/pdf/theme";
import type { DocumentProps } from "../types";

export function OfferDocument({ block, images }: DocumentProps<"offer">) {
  const image = typeof block.image === "object" && block.image ? images.get(block.image.id) : undefined;
  return (
    <View style={styles.block}>
      <Heading label={block.label}>{block.heading}</Heading>
      {block.text && <Text style={styles.paragraph}>{block.text}</Text>}
      <Rows rows={[{ title: "Price", aside: block.price }, ...(block.facts ?? []).map((fact) => ({ key: fact.id, title: fact.label, aside: fact.value }))]} />
      {block.includes && <Text style={{ marginTop: 8 }}>{block.includes}</Text>}
      {block.credit && <Text style={[styles.bold, { marginTop: 6 }]}>{block.credit}</Text>}
      {image && (
        <View style={{ marginTop: 10 }}>
          <FittedImage image={image} />
        </View>
      )}
    </View>
  );
}
