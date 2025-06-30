import React from "react";
import { Box, Text, Group, Avatar, Paper, Rating } from "@mantine/core";
import { Carousel } from "@mantine/carousel";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import styles from "./Home2.module.scss";
import { IconQuote } from "@tabler/icons-react";

const testimonials = [
  {
    name: "Sarah Thompson",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
    role: "UX Designer at Google",
    rating: 5,
    quote:
      "This course was a game-changer for my career. The hands-on projects and mentorship from industry experts were invaluable. I landed my dream job just weeks after finishing!",
  },
  {
    name: "Michael Chen",
    image:
      "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&q=80",
    role: "Freelance Branding Specialist",
    rating: 5,
    quote:
      "I've taken many online design courses, and this is by far the best. The curriculum is incredibly well-structured, and the community is so supportive. Highly recommended!",
  },
  {
    name: "Jessica Miller",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&q=80",
    role: "Product Designer at Meta",
    rating: 5,
    quote:
      "The instructors are true professionals who are passionate about design. Their feedback on my portfolio was instrumental in helping me level up my skills and get hired.",
  },
];

export function Testimonials() {
  const { t } = useTranslation();

  const slides = testimonials.map((t) => (
    <Carousel.Slide key={t.name}>
      <Paper p="xl" radius="lg" className={styles.testimonialCard}>
        <IconQuote size={40} className={styles.quoteIcon} />
        <Text fz="lg" fw={500} mt="md" className={styles.quoteText}>
          {t.quote}
        </Text>
        <Group mt="xl">
          <Avatar src={t.image} alt={t.name} radius="xl" size="lg" />
          <Box>
            <Text fw={700}>{t.name}</Text>
            <Text size="sm" c="dimmed">
              {t.role}
            </Text>
          </Box>
        </Group>
        <Rating value={t.rating} fractions={2} readOnly mt="md" />
      </Paper>
    </Carousel.Slide>
  ));

  return (
    <Box mt="xl" className={styles.testimonialsSection}>
      <Text component="h2" className={styles.sectionTitle} mb="lg">
        {t("home.testimonials.title")}
      </Text>
      <Carousel
        slideSize="100%"
        align="start"
        slidesToScroll={1}
        withIndicators
        loop
        classNames={{
          root: styles.carouselRoot,
          controls: styles.carouselControls,
          indicator: styles.carouselIndicator,
        }}
      >
        {slides}
      </Carousel>
    </Box>
  );
}
