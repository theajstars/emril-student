import {
  Container,
  Grid,
  Text,
  Group,
  ActionIcon,
  Stack,
  rem,
  Title,
  List,
  ThemeIcon,
} from "@mantine/core";
import {
  IconBrandTwitter,
  IconBrandYoutube,
  IconBrandInstagram,
  IconBrandFacebook,
  IconBrandLinkedin,
  IconChevronRight,
} from "@tabler/icons-react";
import { motion } from "framer-motion";
import { Colors } from "../../Lib/data";

const Footer = () => {
  const footerLinks = {
    company: [
      "About Us",
      "Careers",
      "Press",
      "Partners",
      "Blog",
      "Success Stories",
    ],
    resources: [
      "Help Center",

      "Terms of Service",
      "Privacy Policy",
      "Accessibility",
      "Contact Us",
    ],
    teaching: [
      "Join Our Team",
      "Teaching Resources",
      "Instructors",
      "Teacher Training",
      "Teacher Handbook",
    ],
  };

  const socialLinks = [
    { icon: IconBrandTwitter, label: "Twitter" },
    { icon: IconBrandYoutube, label: "YouTube" },
    { icon: IconBrandInstagram, label: "Instagram" },
    { icon: IconBrandFacebook, label: "Facebook" },
    { icon: IconBrandLinkedin, label: "LinkedIn" },
  ];

  return (
    <footer
      style={{
        backgroundColor: Colors.PurplePrimary,
        color: "white",
        marginTop: "100px",
      }}
    >
      <Container size="lg" py={50}>
        <Grid>
          <Grid.Col span={{ base: 12, md: 4 }}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Title order={3} mb="md" c="white">
                EmrilLearn
              </Title>
              <Text size="sm" mb="xl" c="gray.3">
                Transform your career with expert-led courses. Learn at your own
                pace, anywhere, anytime.
              </Text>
              <Group gap="xs">
                {socialLinks.map((social) => (
                  <motion.div
                    key={social.label}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <ActionIcon
                      size="lg"
                      variant="subtle"
                      color="gray.0"
                      radius="xl"
                    >
                      <social.icon
                        style={{ width: rem(18), height: rem(18) }}
                      />
                    </ActionIcon>
                  </motion.div>
                ))}
              </Group>
            </motion.div>
          </Grid.Col>

          {Object.entries(footerLinks).map(([category, links]) => (
            <Grid.Col span={{ base: 6, md: 2 }} key={category}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <Title order={4} mb="md" c="white" tt="capitalize">
                  {category}
                </Title>
                <Stack gap="xs">
                  {links.map((link) => (
                    <Group key={link} gap={5}>
                      <ThemeIcon size="sm" variant="transparent" color="gray.0">
                        <IconChevronRight size={14} />
                      </ThemeIcon>
                      <Text
                        size="sm"
                        c="gray.3"
                        style={{ cursor: "pointer" }}
                        component="a"
                        href="#"
                      >
                        {link}
                      </Text>
                    </Group>
                  ))}
                </Stack>
              </motion.div>
            </Grid.Col>
          ))}
        </Grid>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Text
            size="sm"
            c="gray.3"
            ta="center"
            mt={50}
            style={{
              borderTop: "1px solid rgba(255, 255, 255, 0.1)",
              paddingTop: 20,
            }}
          >
            © {new Date().getFullYear()} EmrilLearn. All rights reserved.
          </Text>
        </motion.div>
      </Container>
    </footer>
  );
};

export default Footer;
