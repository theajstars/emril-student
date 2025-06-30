import { IconMapPin } from "@tabler/icons-react";

import { Button, Group, Text, Textarea } from "@mantine/core";

import { SimpleGrid } from "@mantine/core";

import { TextInput } from "@mantine/core";

import { Stack } from "@mantine/core";

import { Paper } from "@mantine/core";

import { Grid } from "@mantine/core";

import { Title } from "@mantine/core";
import { IconMail, IconPhone } from "@tabler/icons-react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Colors } from "../../../Lib/data";

export default function HomeContact() {
  const { t } = useTranslation();

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <Title order={2} mb={30} mt={50}>
        {t("home.contact.title")}
      </Title>
      <Grid>
        <Grid.Col span={{ base: 12, md: 6 }}>
          <Paper shadow="sm" p="xl" radius="md">
            <Stack>
              <TextInput
                label={t("home.contact.name")}
                placeholder={t("home.contact.namePlaceholder")}
                required
              />
              <TextInput
                label={t("home.contact.email")}
                placeholder={t("home.contact.emailPlaceholder")}
                required
              />
              <TextInput
                label={t("home.contact.subject")}
                placeholder={t("home.contact.subjectPlaceholder")}
                required
              />
              <Textarea
                label={t("home.contact.message")}
                placeholder={t("home.contact.messagePlaceholder")}
                minRows={4}
                required
              />
              <Button color={Colors.PurplePrimary} fullWidth>
                {t("home.contact.sendMessage")}
              </Button>
            </Stack>
          </Paper>
        </Grid.Col>
        <Grid.Col span={{ base: 12, md: 6 }}>
          <SimpleGrid cols={1} spacing="xl">
            <Paper shadow="sm" p="xl" radius="md">
              <Group>
                <IconMail size={24} color={Colors.PurplePrimary} />
                <div>
                  <Text fw={500}>{t("home.contact.email")}</Text>
                  <Text size="sm" c="dimmed">
                    {t("home.contact.supportEmail")}
                  </Text>
                </div>
              </Group>
            </Paper>
            <Paper shadow="sm" p="xl" radius="md">
              <Group>
                <IconPhone size={24} color={Colors.PurplePrimary} />
                <div>
                  <Text fw={500}>{t("home.contact.phone")}</Text>
                  <Text size="sm" c="dimmed">
                    {t("home.contact.phoneNumber")}
                  </Text>
                </div>
              </Group>
            </Paper>
            <Paper shadow="sm" p="xl" radius="md">
              <Group>
                <IconMapPin size={24} color={Colors.PurplePrimary} />
                <div>
                  <Text fw={500}>{t("home.contact.address")}</Text>
                  <Text size="sm" c="dimmed">
                    {t("home.contact.addressText")}
                  </Text>
                </div>
              </Group>
            </Paper>
          </SimpleGrid>
        </Grid.Col>
      </Grid>
    </motion.div>
  );
}
