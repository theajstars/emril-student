import React from "react";
import {
  Box,
  Text,
  Group,
  Avatar,
  Paper,
  SimpleGrid,
  Badge,
  Button,
} from "@mantine/core";
import { motion } from "framer-motion";
import styles from "./Home2.module.scss";

const teachers = [
  {
    name: "Dr. Eleanor Vance",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
    specialty: "Lead UX Instructor",
    description:
      "Eleanor is an award-winning designer with 15 years of experience in the field, specializing in user-centered design and research.",
    subjects: ["UX Research", "Interaction Design", "Prototyping"],
  },
  {
    name: "Marcus Holloway",
    image:
      "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?w=400&q=80",
    specialty: "Branding & Identity Expert",
    description:
      "With a background in fine arts and graphic design, Marcus helps students build compelling brand identities from the ground up.",
    subjects: ["Logo Design", "Brand Strategy", "Visual Identity"],
  },
  {
    name: "Aisha Khan",
    image:
      "https://images.unsplash.com/photo-1580894742597-87bc8789db3d?w=400&q=80",
    specialty: "Frontend Development",
    description:
      "Aisha is a full-stack developer with a passion for teaching clean code and responsive design principles to the next generation.",
    subjects: ["HTML/CSS", "React", "Web Accessibility"],
  },
  {
    name: "David Chen",
    image:
      "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=400&q=80",
    specialty: "Creative Director",
    description:
      "David brings a wealth of agency experience, guiding students through the creative process from concept to final execution.",
    subjects: ["Art Direction", "Campaigns", "Portfolio Review"],
  },
];

export function TeachersSection() {
  const teacherCards = teachers.map((teacher, index) => (
    <motion.div
      key={teacher.name}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Paper withBorder radius="lg" className={styles.teacherCard}>
        <Avatar
          src={teacher.image}
          size={120}
          radius="xl"
          mx="auto"
          className={styles.teacherAvatar}
        />
        <Text ta="center" fz="lg" fw={700} mt="md">
          {teacher.name}
        </Text>
        <Text ta="center" c="var(--home2-primary-blue)" fz="sm" fw={500}>
          {teacher.specialty}
        </Text>
        <Text ta="center" c="dimmed" fz="sm" mt="sm" p="sm">
          {teacher.description}
        </Text>
        <Group justify="center" gap="xs" mt="md" p="sm">
          {teacher.subjects.map((subject) => (
            <Badge key={subject} variant="light">
              {subject}
            </Badge>
          ))}
        </Group>
      </Paper>
    </motion.div>
  ));

  return (
    <Box className={styles.teachersSectionWrapper} mt={80}>
      <Text component="h2" className={styles.sectionTitle} ta="center">
        Meet Our Teachers
      </Text>
      <Text c="dimmed" ta="center" mt="sm" maw={600} mx="auto">
        Learn from the best in the industry. Our instructors are experienced
        professionals who are passionate about sharing their knowledge.
      </Text>
      <SimpleGrid cols={{ base: 1, sm: 2, md: 4 }} spacing="xl" mt={50}>
        {teacherCards}
      </SimpleGrid>
      <Group justify="center" mt={50}>
        <Button size="lg" radius="xl" variant="default">
          View All Teachers
        </Button>
      </Group>
    </Box>
  );
}
