import { Link, Text, View } from "@react-pdf/renderer";
import { Heading, keepTogether, NumberedItem, styles } from "@/lib/pdf/theme";
import type { DocumentProps } from "../types";

export function NextStepsDocument({ block }: DocumentProps<"nextSteps">) {
  return (
    <View style={styles.block}>
      <Heading>{block.heading}</Heading>
      {block.steps?.map((step, index) => (
        <NumberedItem key={step.id ?? index} number={index + 1} keep={keepTogether(step.text)}>
          <Text>{step.text}</Text>
        </NumberedItem>
      ))}
      {block.message && <Text style={{ marginTop: 6 }}>{block.message}</Text>}
      {block.email && (
        <Text style={{ marginTop: 6 }}>
          Email:{" "}
          <Link src={`mailto:${block.email}`} style={styles.link}>
            {block.email}
          </Link>
        </Text>
      )}
      {block.calendarUrl && (
        <Text style={{ marginTop: 6 }}>
          Book a time:{" "}
          <Link src={block.calendarUrl} style={styles.link}>
            {block.calendarUrl}
          </Link>
        </Text>
      )}
    </View>
  );
}
