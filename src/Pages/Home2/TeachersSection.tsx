import React from "react";
import {
  Box,
  Text,
  SimpleGrid,
  Paper,
  Image,
  Stack,
  Title,
} from "@mantine/core";
import { motion } from "framer-motion";
import styles from "./Home2.module.scss";

const teachers = [
  {
    name: "Sienna Hewitt",
    title: "Leadership & Strategy Mentor",
    description:
      "Former co-founder of Opendoor. Expert in scaling startups and corporate leadership.",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=500&q=80",
  },
  {
    name: "Ashwin Santiago",
    title: "Marketing Director",
    description:
      "Leads marketing teams at Netflix, developing global brand campaigns.",
    image:
      "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?w=500&q=80",
  },
  {
    name: "Caitlyn King",
    title: "Business Development Lead",
    description:
      "Specializes in forging strategic partnerships and market expansion.",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=500&q=80",
  },
  {
    name: "Owen Garcia",
    title: "Advertisement Specialist",
    description:
      "Crafts compelling ad campaigns for major brands like Linear and Coinbase.",
    image:
      "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=500&q=80",
  },
  {
    name: "Lulu Meyers",
    title: "Head of Mentorship",
    description:
      "Manages mentorship programs that connect aspiring leaders with industry veterans.",
    image:
      "https://images.unsplash.com/photo-1580894742597-87bc8789db3d?w=500&q=80",
  },
  {
    name: "Orlando Diggs",
    title: "Growth Hacking Expert",
    description:
      "Focuses on innovative and low-cost strategies to grow businesses.",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&q=80",
  },
  {
    name: "Kyla Clay",
    title: "Market Research Analyst",
    description:
      "Drives business strategy by uncovering key market and consumer insights.",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&q=80",
  },
  {
    name: "Brianna Ware",
    title: "Corporate Trainer",
    description:
      "Develops and delivers training programs on leadership and team building.",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&q=80",
  },
];

export function TeachersSection() {
  const teacherCards = teachers.map((teacher, index) => (
    <motion.div
      key={teacher.name}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Paper className={styles.teacherCardFinal} radius="lg" withBorder>
        <Box className={styles.teacherImageContainer}>
          <Image
            src={teacher.image}
            alt={teacher.name}
            className={styles.teacherImageFinal}
          />
        </Box>
        <Stack className={styles.teacherInfo} gap="xs" p="xl">
          <Text className={styles.teacherName}>{teacher.name}</Text>
          <Text className={styles.teacherTitle}>{teacher.title}</Text>
          <Text className={styles.teacherDescription}>
            {teacher.description}
          </Text>
        </Stack>
      </Paper>
    </motion.div>
  ));

  return (
    <Box className={styles.teachersSectionWrapper} mt={80}>
      <Title order={2} className={styles.sectionTitle} ta="center" mb={50}>
        Meet Our Instructors
      </Title>
      <SimpleGrid cols={{ base: 1, sm: 2, md: 4 }} spacing="xl">
        {teacherCards}
      </SimpleGrid>
    </Box>
  );
}
