import { Text, View } from "@react-pdf/renderer";
import { keepTogether, styles } from "./theme";

export interface Row {
  key?: string | null;
  /** Bold, on the left or first. */
  title?: string | null;
  /** The figure or price, set to the right. */
  aside?: string | null;
  text?: string | null;
}

/** Ruled rows: the way most of the new blocks read on paper. A row that fits is never split across pages. */
export function Rows({ rows }: { rows: Row[] }) {
  return (
    <>
      {rows.map((row, index) => (
        <View key={row.key ?? index} style={styles.rule} wrap={!keepTogether(row.title, row.text)}>
          {(row.title || row.aside) && (
            <View style={{ flexDirection: "row", justifyContent: "space-between", gap: 12 }}>
              <Text style={[styles.bold, { flex: 1 }]}>{row.title}</Text>
              {row.aside && <Text style={[styles.muted, { maxWidth: 200, textAlign: "right" }]}>{row.aside}</Text>}
            </View>
          )}
          {row.text && <Text>{row.text}</Text>}
        </View>
      ))}
    </>
  );
}
