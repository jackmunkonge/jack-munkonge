import { Text, View } from "@react-pdf/renderer";
import { FittedImage } from "@/lib/pdf/PdfImage";
import { Heading, keepTogether, styles } from "@/lib/pdf/theme";
import type { DocumentProps } from "../types";

export function GalleryDocument({ block, images }: DocumentProps<"galleryFeature"> | DocumentProps<"galleryGrid">) {
  return (
    <View style={styles.block}>
      <Heading>{block.heading}</Heading>
      {block.items.map((item, index) => {
        const image = typeof item.image === "object" ? images.get(item.image.id) : undefined;
        return (
          <View key={item.id ?? index} style={{ marginBottom: 18 }}>
            {image && <FittedImage image={image} />}
            <View style={{ marginTop: 6 }} wrap={!keepTogether(item.title, item.text)}>
              <Text style={styles.bold}>{item.title}</Text>
              {item.text && <Text>{item.text}</Text>}
            </View>
          </View>
        );
      })}
      {block.note && <Text style={styles.muted}>{block.note}</Text>}
    </View>
  );
}
