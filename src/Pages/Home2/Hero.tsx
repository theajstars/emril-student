import React from "react";
import { Box, Text, Group, Button, Badge, Avatar } from "@mantine/core";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import styles from "./Home2.module.scss";

const teacherAvatars = [
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
];

export function Hero() {
  const { t } = useTranslation();

  return (
    <Box className={styles.heroInner}>
      {/* Floating decorative elements */}
      <div className={styles.floatingCircle1}></div>
      <div className={styles.floatingCircle2}></div>
      <div className={styles.floatingCircle3}></div>

      <Group>
        <Badge variant="outline" className={styles.heroBadge}>
          {t("courses.beginner")}
        </Badge>
        <Badge variant="outline" className={styles.heroBadge}>
          {t("courses.title").toUpperCase()}
        </Badge>
      </Group>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Text component="h1" className={styles.heroTitle}>
          Visual Design +Branding
        </Text>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <Text className={styles.heroDescription} mt="md">
          Gain practical foundations in responsive web design, from layouts and
          visual hierarchy to branding, color, type and so much more
        </Text>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 100, delay: 0.4 }}
      >
        <Button size="xl" radius="xl" className={styles.heroButton} mt={40}>
          Add to Cart for $299
        </Button>
      </motion.div>

      <Group mt={50} justify="space-between">
        <Group>
          <Text size="sm" className={styles.teachersLabel}>
            COURSE TEACHERS
          </Text>
          <Avatar.Group spacing="sm">
            <Avatar src={teacherAvatars[0]} radius="xl" />
            <Avatar src={teacherAvatars[1]} radius="xl" />
          </Avatar.Group>
          <Text size="sm" className={styles.teachersNames}>
            Diane Larafatt & Dawn Norton
          </Text>
        </Group>
      </Group>
    </Box>
  );
}
