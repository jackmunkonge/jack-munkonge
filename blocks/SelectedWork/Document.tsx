import { Link, Text, View } from "@react-pdf/renderer";
import { FittedImage } from "@/lib/pdf/PdfImage";
import { Heading, keepTogether, styles } from "@/lib/pdf/theme";
import type { DocumentProps } from "../types";

export function SelectedWorkDocument({ block, images }: DocumentProps<"selectedWork">) {
  const projects = block.projects.filter((project) => typeof project === "object");
  if (projects.length === 0) return null;
  return (
    <View style={styles.block}>
      <Heading>{block.heading}</Heading>
      {projects.map((project) => {
        const image = typeof project.cover === "object" && project.cover ? images.get(project.cover.id) : undefined;
        const client = typeof project.client === "object" ? project.client?.name : null;
        const details = [client, project.year].filter(Boolean).join(" · ");
        return (
          <View key={project.id} style={{ marginBottom: 18 }}>
            {image && <FittedImage image={image} />}
            <View style={{ marginTop: 6 }} wrap={!keepTogether(project.title, project.summary)}>
              <Text style={styles.bold}>{project.title}</Text>
              {details && <Text style={styles.muted}>{details}</Text>}
              {project.summary && <Text>{project.summary}</Text>}
              {project.externalUrl && (
                <Link src={project.externalUrl} style={styles.link}>
                  {project.externalUrl}
                </Link>
              )}
            </View>
          </View>
        );
      })}
    </View>
  );
}
