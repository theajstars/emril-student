import React from "react";
import { Box, Text, Group, SimpleGrid, Anchor } from "@mantine/core";
import { useTranslation } from "react-i18next";
import styles from "./Home2.module.scss";

const footerLinks = {
  Courses: [
    { label: "Design", link: "#" },
    { label: "Code", link: "#" },
    { label: "Student Works", link: "#" },
  ],
  School: [
    { label: "About us", link: "#" },
    { label: "FAQ", link: "#" },
    { label: "Private Policy", link: "#" },
  ],
  Policy: [
    { label: "Instagram", link: "#" },
    { label: "Facebook", link: "#" },
  ],
};

export function Footer() {
  const { t } = useTranslation();

  const columns = Object.keys(footerLinks).map((key) => (
    <Box key={key}>
      <Text className={styles.footerTitle}>{key}</Text>
      {footerLinks[key as keyof typeof footerLinks].map((item) => (
        <Anchor
          href={item.link}
          key={item.label}
          className={styles.footerLink}
          onClick={(e) => e.preventDefault()}
        >
          {item.label}
        </Anchor>
      ))}
    </Box>
  ));

  return (
    <Box component="footer" className={styles.footer} mt="xl" p="xl">
      <SimpleGrid cols={{ base: 1, sm: 3 }}>{columns}</SimpleGrid>
    </Box>
  );
}
