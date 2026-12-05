import { Text, View } from "@react-pdf/renderer";
import { Heading, keepTogether, NumberedItem, styles } from "@/lib/pdf/theme";
import type { DocumentProps } from "../types";

export function ApproachDocument({ block }: DocumentProps<"approach">) {
  return (
    <View style={styles.block}>
      <Heading>{block.heading}</Heading>
      {block.steps.map((step, index) => (
        <NumberedItem key={step.id ?? index} number={index + 1} keep={keepTogether(step.title, step.description)}>
          <Text style={styles.bold}>{step.title}</Text>
          {step.description && <Text>{step.description}</Text>}
        </NumberedItem>
      ))}
    </View>
  );
}
