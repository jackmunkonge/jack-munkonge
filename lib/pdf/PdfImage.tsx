import { Image } from "@react-pdf/renderer";
import type { PdfImage } from "./images";
import { CONTENT_WIDTH } from "./theme";

const MAX_HEIGHT = 520;

/** Full column width, unless that would make a tall picture overrun the page. */
export function FittedImage({ image }: { image: PdfImage }) {
  const height = Math.min(MAX_HEIGHT, (CONTENT_WIDTH * image.height) / image.width);
  // eslint-disable-next-line jsx-a11y/alt-text -- the PDF image element takes no alt text
  return <Image src={{ data: image.data, format: "jpg" }} style={{ width: CONTENT_WIDTH, height, objectFit: "contain" }} />;
}
