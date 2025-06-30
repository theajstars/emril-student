import React from "react";
import { Box, Text, List, ThemeIcon, Image } from "@mantine/core";
import {
  IconCircleCheck,
  IconCheck,
  IconArrowRight,
} from "@tabler/icons-react";
import { useTranslation } from "react-i18next";
import styles from "./Home2.module.scss";

const accessFeatures = [
  "Projects and code that you can alter and include in your own sites and portfolio",
  "Resources to get you started and going post-course",
  "Deep theory and practical, go-at-your-own pace learning course, with the help from our industry experts and experienced teachers",
];

const accessImageUrl =
  "https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?q=80&w=2512&auto=format&fit=crop";

export function GetAccess() {
  const { t } = useTranslation();

  const items = accessFeatures.map((feature, index) => (
    <List.Item
      key={index}
      icon={
        <ThemeIcon color="var(--home2-primary-blue)" size={24} radius="xl">
          <IconCircleCheck size={16} />
        </ThemeIcon>
      }
    >
      {feature}
    </List.Item>
  ));
  return (
    <Box className={styles.getAccessSection}>
      <Text component="h2" className={styles.sectionTitle}>
        Get access to Visual Design+Branding
      </Text>
      <List spacing="md" size="sm" mt="lg" className={styles.accessList}>
        {items}
      </List>
      <Image src={accessImageUrl} alt="Abstract waves" radius="lg" mt="xl" />
    </Box>
  );
}
