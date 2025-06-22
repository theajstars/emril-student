import React from "react";
import {
  Box,
  Text,
  Group,
  Avatar,
  Paper,
  Badge,
  Button,
  Stack,
} from "@mantine/core";
import { Carousel } from "@mantine/carousel";
import { motion } from "framer-motion";
import {
  IconStar,
  IconUsers,
  IconBook,
  IconAward,
  IconHeart,
  IconBrandLinkedin,
  IconBrandTwitter,
  IconChevronLeft,
  IconChevronRight,
} from "@tabler/icons-react";
import styles from "./Home2.module.scss";

const teachers = [
  {
    name: "Dr. Eleanor Vance",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
    specialty: "Lead UX Instructor",
    description:
      "Award-winning designer with 15+ years of experience in user-centered design and research.",
    subjects: ["UX Research", "Interaction Design", "Prototyping"],
    rating: 4.9,
    students: 1247,
    courses: 8,
    experience: "15+ years",
    linkedin: "#",
    twitter: "#",
  },
  {
    name: "Marcus Holloway",
    image:
      "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?w=400&q=80",
    specialty: "Branding & Identity Expert",
    description:
      "Fine arts background helping students build compelling brand identities from the ground up.",
    subjects: ["Logo Design", "Brand Strategy", "Visual Identity"],
    rating: 4.8,
    students: 892,
    courses: 6,
    experience: "12+ years",
    linkedin: "#",
    twitter: "#",
  },
  {
    name: "Aisha Khan",
    image:
      "https://images.unsplash.com/photo-1580894742597-87bc8789db3d?w=400&q=80",
    specialty: "Frontend Development",
    description:
      "Full-stack developer passionate about teaching clean code and responsive design principles.",
    subjects: ["HTML/CSS", "React", "Web Accessibility"],
    rating: 4.9,
    students: 1563,
    courses: 12,
    experience: "8+ years",
    linkedin: "#",
    twitter: "#",
  },
  {
    name: "David Chen",
    image:
      "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=400&q=80",
    specialty: "Creative Director",
    description:
      "Agency veteran guiding students through the creative process from concept to execution.",
    subjects: ["Art Direction", "Campaigns", "Portfolio Review"],
    rating: 4.7,
    students: 734,
    courses: 5,
    experience: "18+ years",
    linkedin: "#",
    twitter: "#",
  },
];

export function TeachersSection() {
  const teacherCards = teachers.map((teacher, index) => (
    <motion.div
      key={teacher.name}
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Paper className={styles.teacherCardClean} radius="lg" withBorder>
        <Group gap="lg" align="flex-start" p="xl">
          {/* Avatar Section */}
          <Box className={styles.avatarSectionClean}>
            <Avatar
              src={teacher.image}
              size={70}
              radius="xl"
              className={styles.teacherAvatarClean}
            />
            <Group gap="xs" mt="sm" className={styles.ratingGroupClean}>
              <IconStar size={12} fill="#FFD700" color="#FFD700" />
              <Text size="xs" fw={600} c="dark.6">
                {teacher.rating}
              </Text>
            </Group>
          </Box>

          {/* Content Section */}
          <Stack gap="xs" style={{ flex: 1 }}>
            <Box>
              <Text fz="lg" fw={700} c="dark.8">
                {teacher.name}
              </Text>
              <Text fz="sm" c="var(--home2-primary-blue)" fw={600}>
                {teacher.specialty}
              </Text>
            </Box>

            <Text c="dimmed" fz="sm" lh={1.5} lineClamp={2}>
              {teacher.description}
            </Text>

            {/* Stats */}
            <Group gap="md" mt="xs">
              <Group gap={4}>
                <IconUsers size={14} color="var(--home2-primary-blue)" />
                <Text size="xs" c="dimmed" fw={500}>
                  {teacher.students.toLocaleString()}
                </Text>
              </Group>
              <Group gap={4}>
                <IconBook size={14} color="var(--home2-accent-green)" />
                <Text size="xs" c="dimmed" fw={500}>
                  {teacher.courses} courses
                </Text>
              </Group>
              <Group gap={4}>
                <IconAward size={14} color="#FF6B6B" />
                <Text size="xs" c="dimmed" fw={500}>
                  {teacher.experience}
                </Text>
              </Group>
            </Group>
          </Stack>

          {/* Right Section */}
          <Stack gap="sm" align="flex-end">
            <Group gap="xs" wrap="wrap" justify="flex-end">
              {teacher.subjects.slice(0, 2).map((subject) => (
                <Badge
                  key={subject}
                  variant="light"
                  size="xs"
                  className={styles.subjectBadgeClean}
                >
                  {subject}
                </Badge>
              ))}
              {teacher.subjects.length > 2 && (
                <Badge
                  variant="light"
                  size="xs"
                  className={styles.moreBadgeClean}
                >
                  +{teacher.subjects.length - 2}
                </Badge>
              )}
            </Group>

            <Group gap="xs">
              <Button
                variant="subtle"
                size="xs"
                color="gray"
                p={4}
                className={styles.socialButtonClean}
              >
                <IconBrandLinkedin size={14} />
              </Button>
              <Button
                variant="subtle"
                size="xs"
                color="gray"
                p={4}
                className={styles.socialButtonClean}
              >
                <IconBrandTwitter size={14} />
              </Button>
            </Group>
          </Stack>
        </Group>
      </Paper>
    </motion.div>
  ));

  return (
    <Box className={styles.teachersSectionWrapper} mt={80}>
      {/* Header */}
      <Box ta="center" mb={60}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <Text component="h2" className={styles.sectionTitle}>
            Meet Our Expert Instructors
          </Text>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Text c="dimmed" mt="md" maw={600} mx="auto" fz="lg">
            Learn from industry professionals who are passionate about sharing
            their knowledge and experience.
          </Text>
        </motion.div>
      </Box>

      {/* Carousel */}
      <Box className={styles.carouselWrapper}>
        <Carousel
          withIndicators
          height={280}
          slideSize="33.333%"
          slideGap="lg"
          loop
          align="start"
          slidesToScroll={1}
          classNames={{
            root: styles.carouselRoot,
            controls: styles.carouselControls,
            indicator: styles.carouselIndicator,
          }}
        >
          {teacherCards}
        </Carousel>
      </Box>

      {/* CTA Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <Group justify="center" mt={60}>
          <Button
            size="lg"
            radius="xl"
            className={styles.viewAllButtonNew}
            leftSection={<IconHeart size={18} />}
          >
            View All Instructors
          </Button>
        </Group>
      </motion.div>
    </Box>
  );
}
