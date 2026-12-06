import { Text, View } from "@react-pdf/renderer";
import { FittedImage } from "@/lib/pdf/PdfImage";
import { Rows } from "@/lib/pdf/Rows";
import { Heading, styles } from "@/lib/pdf/theme";
import type { DocumentProps } from "../types";

export function CredentialsDocument({ block, images }: DocumentProps<"credentials">) {
  const image = typeof block.image === "object" && block.image ? images.get(block.image.id) : undefined;
  return (
    <View style={styles.block}>
      <Heading label={block.label ?? undefined}>{block.heading}</Heading>
      {block.text && <Text style={styles.paragraph}>{block.text}</Text>}
      {Boolean(block.points?.length) && <Rows rows={block.points!.map((point) => ({ key: point.id, title: point.text }))} />}
      {image && (
        <View style={{ marginTop: 10 }}>
          <FittedImage image={image} />
        </View>
      )}
    </View>
  );
}
