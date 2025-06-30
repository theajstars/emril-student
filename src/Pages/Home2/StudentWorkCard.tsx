import React from "react";
import {
  Box,
  Text,
  Group,
  Button,
  SimpleGrid,
  Paper,
  Image,
} from "@mantine/core";
import {
  IconArrowRight,
  IconBrandApple,
  IconBrandGoogle,
  IconBrandMeta,
  IconBrandFigma,
  IconDatabase,
} from "@tabler/icons-react";
import { useTranslation } from "react-i18next";
import styles from "./Home2.module.scss";
import cx from "clsx";

// Placeholder for a background image
const cardBgImage =
  "https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?w=800&q=80";

const companies = [
  { name: "Apple", icon: IconBrandApple },
  { name: "Google", icon: IconBrandGoogle },
  { name: "Meta", icon: IconBrandMeta },
  { name: "Nike", icon: IconDatabase }, // Placeholder
  { name: "Coinbase", icon: IconDatabase }, // Placeholder
  { name: "Microsoft", icon: IconDatabase }, // Placeholder
  { name: "Figma", icon: IconBrandFigma },
];

export function StudentWorkCard() {
  const { t } = useTranslation();

  const logos = companies.map((company) => (
    <Paper key={company.name} withBorder className={styles.companyLogoWrapper}>
      <company.icon size={24} color="var(--mantine-color-gray-6)" />
    </Paper>
  ));

  return (
    <Paper radius="lg" className={styles.sidebarCard}>
      <Box className={styles.studentWorkImageContainer}>
        <Image src={cardBgImage} radius="lg" alt="Abstract background" />
      </Box>
      <Box p="lg">
        <Text mt="md" fz="sm" c="dimmed">
          Our students are based all over the world and work at creative
          companies large and small. Why not check out some of their work?
        </Text>
        <Button
          variant="filled"
          className={styles.viewWorkButton}
          rightSection={<IconArrowRight size={16} />}
          mt="lg"
          radius="xl"
          fullWidth
        >
          View Student's Work
        </Button>
      </Box>
      <SimpleGrid cols={4} spacing="md" p="lg">
        {logos}
      </SimpleGrid>
    </Paper>
  );
}
