import React from "react";

import {
  Container,
  Title,
  Text,
  Card,
  Group,
  Stack,
  Button,
  Loader,
  Center,
  Tooltip,
  ActionIcon,
} from "@mantine/core";
import {
  IconDownload,
  IconFile,
  IconFileText,
  IconFileZip,
  IconFileCode,
} from "@tabler/icons-react";

import "./styles.scss";
import { useParams } from "react-router-dom";
import { usePerformRequest } from "../../Lib/usePerformRequest";
import { NonPaginatedResponse } from "../../Lib/responses";
import { MaterialProps } from "../../Lib/types";
import { Endpoints } from "../../Lib/endpoints";

function getFileIcon(filename: string) {
  const ext = filename.split(".").pop()?.toLowerCase();
  if (["pdf"].includes(ext!)) return <IconFile color="#e63946" />;
  if (["zip", "rar", "7z"].includes(ext!))
    return <IconFileZip color="#f59e42" />;
  if (["jpg", "jpeg", "png", "gif", "bmp", "svg", "webp"].includes(ext!))
    return <IconFile color="#38bdf8" />;
  if (
    [
      "js",
      "ts",
      "tsx",
      "py",
      "java",
      "cpp",
      "c",
      "cs",
      "rb",
      "go",
      "php",
      "html",
      "css",
      "json",
    ].includes(ext!)
  )
    return <IconFileCode color="#6366f1" />;
  if (["txt", "md", "rtf"].includes(ext!))
    return <IconFileText color="#64748b" />;
  return <IconFile color="#a78bfa" />;
}

const LessonMaterials: React.FC = () => {
  const { lessonID } = useParams();
  const { data: materials, isLoading } = usePerformRequest<
    NonPaginatedResponse<MaterialProps[]>
  >({
    method: Endpoints.GetLessonMaterials(lessonID as string).method,
    route: Endpoints.GetLessonMaterials(lessonID as string).route,
  });

  return (
    <Container size="lg" className="lesson-materials-container">
      <Title order={2} className="materials-title" mb="xl" ta="center">
        Lesson Materials
      </Title>
      {isLoading ? (
        <Center h={300}>
          <Loader size="xl" color="violet" />
        </Center>
      ) : !materials?.data || materials.data.length === 0 ? (
        <Center h={220}>
          <Text size="lg" c="dimmed">
            No materials available for this lesson yet.
          </Text>
        </Center>
      ) : (
        <Stack gap="xl" className="materials-list">
          {materials.data.map((material) => (
            <Card
              key={material.id}
              shadow="md"
              radius="lg"
              withBorder
              className="material-card"
            >
              <Group align="flex-start" justify="space-between" wrap="nowrap">
                <Stack gap={4} className="material-info">
                  <Title order={4} className="material-title">
                    {material.title}
                  </Title>
                  <Text size="sm" c="dimmed" className="material-description">
                    {material.description}
                  </Text>
                  <Group gap="xs" className="material-files">
                    {material.files && material.files.length > 0 ? (
                      material.files.map((file, idx) => (
                        <Card
                          key={file}
                          p="md"
                          radius="md"
                          withBorder
                          className="file-card"
                        >
                          <Group gap="sm" align="center">
                            {getFileIcon(file)}
                            <Text
                              size="sm"
                              className="file-name"
                              lineClamp={1}
                              style={{ maxWidth: 180 }}
                            >
                              {file.split("/").pop()}
                            </Text>
                            <Tooltip label="Download" withArrow>
                              <ActionIcon
                                component="a"
                                href={file}
                                download
                                target="_blank"
                                rel="noopener noreferrer"
                                color="violet"
                                size="lg"
                                variant="light"
                                className="download-btn"
                              >
                                <IconDownload size={20} />
                              </ActionIcon>
                            </Tooltip>
                          </Group>
                        </Card>
                      ))
                    ) : (
                      <Text size="xs" c="dimmed">
                        No files attached.
                      </Text>
                    )}
                  </Group>
                </Stack>
              </Group>
            </Card>
          ))}
        </Stack>
      )}
    </Container>
  );
};

export default LessonMaterials;
