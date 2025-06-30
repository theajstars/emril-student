import React from "react";
import { Box, Text, Group, Avatar, Stack } from "@mantine/core";
import { useTranslation } from "react-i18next";
import styles from "./Home2.module.scss";

const instructors = [
  {
    name: "Diane Larafatt",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face",
    description:
      "Diane is a branding and design freelancer based in Brooklyn. She previously worked at creative agencies in Brooklyn, with startup in Santiago and was part of the SuperHi team.",
  },
  {
    name: "Dawn Norton",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    description:
      "Dawn is a Toronto-based senior visual designer. His site is a site for making websites from scratch. He previously worked for as a visual designer for SuperHi, Nike and Huge.",
  },
];

const studentAvatars = [
  "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=100&h=100&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=100&h=100&fit=crop&crop=face",
];

export function WhatYoullLearn() {
  const { t } = useTranslation();

  const instructorProfiles = instructors.map((instructor) => (
    <Group key={instructor.name} mt="lg" align="flex-start">
      <Avatar src={instructor.image} size="lg" radius="xl" />
      <Stack gap={0}>
        <Text fw={500}>{instructor.name}</Text>
        <Text size="sm" c="dimmed" style={{ maxWidth: 250 }}>
          {instructor.description}
        </Text>
      </Stack>
    </Group>
  ));

  return (
    <Box className={styles.learnSection} p="xl">
      <Text component="h2" className={styles.sectionTitle}>
        What you'll learn
      </Text>
      <Text c="dimmed" fz="sm" mt="sm">
        Our flexible, 8-week online course provides foundations in responsive
        web design, user interfaces and branding. It's aimed towards those who
        want to improve their digital design skills, understand what makes
        designs effective and design with confidence.
      </Text>

      {instructorProfiles}

      <Group mt="xl" align="center">
        <Avatar.Group>
          {studentAvatars.map((url) => (
            <Avatar key={url} src={url} radius="xl" />
          ))}
          <Avatar radius="xl">+96</Avatar>
        </Avatar.Group>
        <Text fw={500} c="dimmed">
          100+ students completed course
        </Text>
      </Group>
    </Box>
  );
}
