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
import { useTranslation } from "react-i18next";
import { Colors } from "../../Lib/data";

const Footer = () => {
  const { t } = useTranslation();

  const footerLinks = {
    company: [
      t("footer.aboutUs"),
      t("footer.careers"),
      t("footer.press"),
      t("footer.partners"),
      t("footer.blog"),
      t("footer.successStories"),
    ],
    resources: [
      t("footer.helpCenter"),
      t("footer.termsOfService"),
      t("footer.privacyPolicy"),
      t("footer.accessibility"),
      t("footer.contactUs"),
    ],
    teaching: [
      t("footer.joinOurTeam"),
      t("footer.teachingResources"),
      t("footer.instructors"),
      t("footer.teacherTraining"),
      t("footer.teacherHandbook"),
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
                {t("footer.tagline")}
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
                  {t(`footer.${category}`)}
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
            {t("footer.copyright", { year: new Date().getFullYear() })}
          </Text>
        </motion.div>
      </Container>
    </footer>
  );
};

export default Footer;
