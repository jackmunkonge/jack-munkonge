import { Text, View } from "@react-pdf/renderer";
import { Rows } from "@/lib/pdf/Rows";
import { Heading, keepTogether, styles } from "@/lib/pdf/theme";
import type { DocumentProps } from "../types";

export function ObjectionsDocument({ block }: DocumentProps<"objections">) {
  return (
    <View style={styles.block}>
      <Heading label={block.label ?? undefined}>{block.heading}</Heading>
      {block.objections.map((objection, index) => (
        <View key={objection.id ?? index} style={styles.paragraph} wrap={!keepTogether(objection.quote, objection.answer)}>
          <Text style={styles.bold}>{objection.quote}</Text>
          <Text>{objection.answer}</Text>
        </View>
      ))}
      {Boolean(block.checks?.length) && (
        <View style={{ marginTop: 10 }}>
          {block.checksLabel && <Text style={styles.label}>{block.checksLabel}</Text>}
          <Rows rows={block.checks!.map((check) => ({ key: check.id, title: check.title, text: check.text }))} />
        </View>
      )}
    </View>
  );
}
