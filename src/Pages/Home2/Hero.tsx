import React from "react";
import { Box, Text, Group, Button, Badge, Avatar } from "@mantine/core";
import { motion } from "framer-motion";
import styles from "./Home2.module.scss";

const teacherAvatars = [
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
];

// A placeholder URL for the 3D blob image
const blobImageUrl =
  "https://static.vecteezy.com/system/resources/previews/024/093/989/original/3d-green-blob-free-png.png";

export function Hero() {
  return (
    <Box className={styles.heroInner}>
      <Group>
        <Badge variant="outline" className={styles.heroBadge}>
          BEGINNER
        </Badge>
        <Badge variant="outline" className={styles.heroBadge}>
          COURSE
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

      <motion.img
        src={blobImageUrl}
        alt="Abstract 3D Shape"
        className={styles.blobImage}
        initial={{ opacity: 0, scale: 0.5, rotate: -45 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 50, duration: 1, delay: 0.6 }}
      />
    </Box>
  );
}
