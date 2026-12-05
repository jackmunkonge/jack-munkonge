import { Text, View } from "@react-pdf/renderer";
import { FittedImage } from "@/lib/pdf/PdfImage";
import { styles } from "@/lib/pdf/theme";
import type { DocumentProps } from "../types";

export function ImageDocument({ block, images }: DocumentProps<"image">) {
  if (typeof block.media !== "object") return null;
  const image = images.get(block.media.id);
  const caption = block.caption || block.media.caption;
  if (!image) return null;
  return (
    <View style={styles.block} wrap={false}>
      <FittedImage image={image} />
      {caption && <Text style={[styles.muted, { marginTop: 6, fontSize: 9 }]}>{caption}</Text>}
    </View>
  );
}
