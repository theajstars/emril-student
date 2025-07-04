import React from "react";
import { useTranslation } from "react-i18next";

import {
  Container,
  Title,
  Text,
  Card,
  Group,
  Grid,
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
  const { t } = useTranslation();
  const { data: materials, isLoading } = usePerformRequest<
    NonPaginatedResponse<MaterialProps[]>
  >({
    method: Endpoints.GetLessonMaterials(lessonID as string).method,
    route: Endpoints.GetLessonMaterials(lessonID as string).route,
  });

  return (
    <Container size="lg" className="lesson-materials-container">
      <Title order={2} className="materials-title" mb="xl" ta="center">
        {t("lessonMaterials.title")}
      </Title>
      {isLoading ? (
        <Center h={300}>
          <Loader size="xl" color="violet" />
        </Center>
      ) : !materials?.data || materials.data.length === 0 ? (
        <Center h={220}>
          <Text size="lg" c="dimmed">
            {t("lessonMaterials.noMaterials")}
          </Text>
        </Center>
      ) : (
        <Grid gutter={32} className="materials-grid">
          {materials.data.map((material) => (
            <Grid.Col
              key={material.id}
              span={{ base: 12, sm: 6, md: 4, lg: 3 }}
              style={{
                display: "flex",
                flexDirection: "column",
                height: "100%",
              }}
            >
              <Card
                shadow="md"
                radius={12}
                withBorder
                className="material-card-grid"
                style={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <Group align="flex-start" justify="space-between" wrap="nowrap">
                  <div className="material-info">
                    <Title order={4} className="material-title-grid">
                      {material.title}
                    </Title>
                    <Text
                      size="sm"
                      c="dimmed"
                      className="material-description-grid"
                    >
                      {material.description}
                    </Text>
                  </div>
                </Group>
                <Group gap="xs" className="material-files-grid" mt="md">
                  {material.files && material.files.length > 0 ? (
                    material.files.map((file, idx) => (
                      <Card
                        key={file}
                        p="sm"
                        radius={8}
                        withBorder
                        className="file-card-grid"
                      >
                        <Group gap="sm" align="center">
                          {getFileIcon(file)}
                          <Text
                            size="sm"
                            className="file-name-grid"
                            lineClamp={1}
                            style={{ maxWidth: 120 }}
                          >
                            {file.split("/").pop()}
                          </Text>
                          <Tooltip
                            label={t("lessonMaterials.download")}
                            withArrow
                          >
                            <ActionIcon
                              component="a"
                              href={file}
                              download
                              target="_blank"
                              rel="noopener noreferrer"
                              color="violet"
                              size="md"
                              variant="light"
                              className="download-btn-grid"
                            >
                              <IconDownload size={18} />
                            </ActionIcon>
                          </Tooltip>
                        </Group>
                      </Card>
                    ))
                  ) : (
                    <Text size="xs" c="dimmed">
                      {t("lessonMaterials.noFilesAttached")}
                    </Text>
                  )}
                </Group>
              </Card>
            </Grid.Col>
          ))}
        </Grid>
      )}
    </Container>
  );
};

export default LessonMaterials;
