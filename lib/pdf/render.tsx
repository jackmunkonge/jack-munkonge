import { Document, Page, renderToBuffer, Text, View } from "@react-pdf/renderer";
import { renderDocument } from "../../blocks/documentRegistry";
import type { Proposal } from "../../payload-types";
import type { PdfImage } from "./images";
import { PAGE_MARGIN, styles } from "./theme";

/** Every cover look carries the title itself; without one, the PDF opens with a plain title block. */
export const opensWithCover = (sections: Proposal["sections"]) => Boolean(sections?.[0]?.blockType.startsWith("cover"));

/**
 * The proposal as an A4 PDF. The same content always gives the same bytes: fonts and pictures are embedded,
 * and the file is dated from the proposal rather than the clock.
 */
export function renderProposalPdf(proposal: Proposal, images: Map<number, PdfImage>) {
  const sections = proposal.sections ?? [];
  const updated = new Date(proposal.updatedAt);
  const hasCover = opensWithCover(sections);
  return renderToBuffer(
    <Document title={proposal.title} language="en-GB" creationDate={updated} modificationDate={updated}>
      <Page size="A4" style={styles.page}>
        {!hasCover && (
          <View style={styles.block}>
            <Text style={styles.label}>Prepared for {proposal.clientName}</Text>
            <Text style={styles.title}>{proposal.title}</Text>
          </View>
        )}
        {sections.map((section, index) => renderDocument(section, { proposal, images }, section.id ?? index))}
        <Text
          fixed
          // A fixed width: the text is measured before the page count is known, so a width taken from its content
          // is too narrow once "9 / 9" becomes "10 / 12", and the letters then stack into a column.
          style={[styles.label, { position: "absolute", bottom: PAGE_MARGIN / 2, right: PAGE_MARGIN, width: 80, height: 12, textAlign: "right" }]}
          render={({ pageNumber, totalPages }) => `${pageNumber} / ${totalPages}`}
        />
      </Page>
    </Document>,
  );
}
