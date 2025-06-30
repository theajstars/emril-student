import React from "react";
import { Accordion, Box, Text, Image, Group, Button } from "@mantine/core";
import { useTranslation } from "react-i18next";
import styles from "./Home2.module.scss";

const courseItems = [
  {
    value: "history",
    title: "Design History, Elements + Principles",
    description:
      "Welcome to the course! In our first week, we'll cover a concise design history and break down the design elements and principles. You'll learn about important design milestones throughout history to deepen your understanding and appreciation of design.",
    image:
      "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=800&q=80",
  },
  {
    value: "grid",
    title: "Grid, Layout + Visual Hierarchy",
    description: "...",
    image: null,
  },
  {
    value: "color",
    title: "Color + Type",
    description: "...",
    image: null,
  },
  {
    value: "branding-research",
    title: "Branding: Research + Logo Design",
    description: "...",
    image: null,
  },
  {
    value: "branding-guidelines",
    title: "Branding: Visual Identity + Brand Guidelines",
    description: "...",
    image: null,
  },
  {
    value: "screens1",
    title: "Designing For Screens: Part 1",
    description: "...",
    image: null,
  },
  {
    value: "screens2",
    title: "Designing For Screens: Part 2",
    description: "...",
    image: null,
  },
];

export function CourseContent() {
  const { t } = useTranslation();

  const items = courseItems.map((item) => (
    <Accordion.Item key={item.value} value={item.value}>
      <Accordion.Control>{item.title}</Accordion.Control>
      <Accordion.Panel>
        <Text size="sm" c="dimmed">
          {item.description}
        </Text>
        {item.image && <Image src={item.image} radius="md" mt="md" />}
      </Accordion.Panel>
    </Accordion.Item>
  ));

  return (
    <Box mt="xl" className={styles.courseContentSection} p="xl">
      <Text component="h2" className={styles.sectionTitle}>
        Course content
      </Text>
      <Accordion defaultValue="history" variant="separated" mt="lg">
        {items}
      </Accordion>
      <Button variant="default" fullWidth mt="lg" size="md" radius="xl">
        {t("courses.showMore")}
      </Button>
    </Box>
  );
}
