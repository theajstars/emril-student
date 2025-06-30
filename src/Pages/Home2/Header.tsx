import React, { useContext } from "react";
import {
  Group,
  Button,
  Box,
  Burger,
  Drawer,
  Text,
  Image,
  ActionIcon,
  Tooltip,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import {
  IconSearch,
  IconShoppingCart,
  IconBrain,
  IconSun,
  IconMoon,
} from "@tabler/icons-react";
import { motion } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import styles from "./Home2.module.scss";
import cx from "clsx";
import { AppName, LogoSmall } from "../../Lib/data";
import { AllFatherContext } from "../../App";
import { RouteList } from "../../Lib/routes";

export function Header() {
  const [opened, { toggle }] = useDisclosure(false);
  const location = useLocation();
  const context = useContext(AllFatherContext);
  const { t } = useTranslation();

  const { theme, toggleTheme } = context || {
    theme: "light",
    toggleTheme: () => {},
  };

  const items = RouteList.map((link) => (
    <Link to={link.link} key={link.label}>
      <Button
        className={styles.link}
        size="xs"
        fz={14}
        variant={location.pathname === link.link ? "filled" : "subtle"}
        onClick={() => {}}
      >
        {link.label}
      </Button>
    </Link>
  ));

  return (
    <header className={styles.header}>
      <Group justify="space-between" h="100%">
        <Group>
          <Image src={LogoSmall} alt={AppName} width={40} height={40} />
          <Text size="xl" fw={700} className={styles.logoText}>
            {AppName}
          </Text>
        </Group>

        <Group h="100%" gap={30} visibleFrom="sm">
          {items}
        </Group>

        <Group visibleFrom="sm">
          <Button variant="subtle" color="gray" className={styles.actionButton}>
            <IconSearch size={20} />
          </Button>
          <Button variant="subtle" color="gray" className={styles.actionButton}>
            <IconShoppingCart size={20} />
            <Text span fz="sm" ml={5}>
              Cart (0)
            </Text>
          </Button>

          {/* Dark Mode Toggle */}
          <Tooltip
            label={
              theme === "dark" ? t("theme.lightMode") : t("theme.darkMode")
            }
            position="bottom"
            withArrow
          >
            <ActionIcon
              onClick={toggleTheme}
              className={styles.themeToggle}
              variant="subtle"
              size="lg"
              radius="md"
              styles={{
                root: {
                  transition: "all 0.3s ease",
                  "&:hover": {
                    backgroundColor: "rgba(98, 0, 238, 0.1)",
                    transform: "scale(1.1)",
                  },
                },
              }}
            >
              <motion.div
                key={theme}
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{
                  type: "spring",
                  stiffness: 200,
                  damping: 10,
                }}
              >
                {theme === "dark" ? (
                  <IconSun size={18} />
                ) : (
                  <IconMoon size={18} />
                )}
              </motion.div>
            </ActionIcon>
          </Tooltip>

          <Button
            variant="default"
            radius="xl"
            size="md"
            className={styles.signInButton}
            component={Link}
            to="/login"
          >
            {t("auth.signIn")}
          </Button>
        </Group>

        <Burger opened={opened} onClick={toggle} hiddenFrom="sm" size="sm" />
      </Group>

      <Drawer
        opened={opened}
        onClose={toggle}
        title="Menu"
        padding="md"
        size="md"
        hiddenFrom="sm"
        position="right"
      >
        {items}
        <Group mt="lg">
          <Button variant="subtle" color="gray">
            <IconSearch size={20} />
          </Button>
          <Button variant="subtle" color="gray">
            <IconShoppingCart size={20} />
            <Text span>Cart (0)</Text>
          </Button>

          {/* Dark Mode Toggle in Mobile Menu */}
          <Tooltip
            label={
              theme === "dark" ? t("theme.lightMode") : t("theme.darkMode")
            }
            position="bottom"
            withArrow
          >
            <ActionIcon
              onClick={toggleTheme}
              variant="subtle"
              size="lg"
              radius="md"
              styles={{
                root: {
                  transition: "all 0.3s ease",
                  "&:hover": {
                    backgroundColor: "rgba(98, 0, 238, 0.1)",
                    transform: "scale(1.1)",
                  },
                },
              }}
            >
              <motion.div
                key={theme}
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{
                  type: "spring",
                  stiffness: 200,
                  damping: 10,
                }}
              >
                {theme === "dark" ? (
                  <IconSun size={18} />
                ) : (
                  <IconMoon size={18} />
                )}
              </motion.div>
            </ActionIcon>
          </Tooltip>

          <Button variant="default" radius="xl" fullWidth>
            {t("auth.signIn")}
          </Button>
        </Group>
      </Drawer>
    </header>
  );
}
