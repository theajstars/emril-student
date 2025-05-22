import { useState, useEffect } from "react";
import {
  AppShell,
  Burger,
  Group,
  Button,
  UnstyledButton,
  Text,
  rem,
  useMantineTheme,
  Menu,
  Avatar,
  Drawer,
  Stack,
  ActionIcon,
  Divider,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  IconShoppingCart,
  IconUser,
  IconBookmark,
  IconSettings,
  IconLogout,
  IconLogin,
  IconUserPlus,
  IconDashboard,
  IconChevronDown,
} from "@tabler/icons-react";
import { Colors } from "../../Lib/data";

const Navbar = () => {
  const [opened, { toggle }] = useDisclosure();
  const [scrolled, setScrolled] = useState(false);
  const theme = useMantineTheme();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Home", path: "/" },
    { label: "Courses", path: "/courses" },
    { label: "Plans", path: "/plans" },
    { label: "Contact Us", path: "/contact-us" },
  ];

  return (
    <AppShell.Header
      style={{
        backgroundColor: scrolled ? Colors.PurplePrimary : theme.white,
        borderBottom: scrolled ? `1px solid ${theme.colors.gray[2]}` : "none",
        transition: "all 0.3s ease",
        height: "64px",
      }}
    >
      <Group h="100%" px="md" justify="space-between">
        <Group>
          <Burger opened={opened} onClick={toggle} hiddenFrom="sm" size="sm" />
          <Text
            size="xl"
            fw={700}
            c={scrolled ? theme.white : Colors.PurplePrimary}
            onClick={() => navigate("/")}
            style={{ cursor: "pointer" }}
          >
            EmrilLearn
          </Text>
        </Group>

        <Group gap="xl" visibleFrom="sm">
          {navItems.map((item) => (
            <UnstyledButton
              key={item.label}
              onClick={() => navigate(item.path)}
              style={{ color: scrolled ? theme.white : Colors.PurplePrimary }}
            >
              {item.label}
            </UnstyledButton>
          ))}
        </Group>

        <Group>
          <ActionIcon
            variant="subtle"
            size="lg"
            radius="md"
            aria-label="Cart"
            color="gray"
          >
            <IconShoppingCart size={20} />
          </ActionIcon>
        </Group>
      </Group>

      <Drawer
        opened={opened}
        onClose={toggle}
        size="100%"
        padding="md"
        hiddenFrom="sm"
        zIndex={1000}
      >
        <Stack h="100%" justify="center" align="center" gap="xl">
          {navItems.map((item) => (
            <Button
              key={item.label}
              variant="subtle"
              size="lg"
              onClick={() => {
                navigate(item.path);
                toggle();
              }}
            >
              {item.label}
            </Button>
          ))}
          <Divider w="100%" />
          <Button
            variant="light"
            color={Colors.PurplePrimary}
            leftSection={<IconLogin size={20} />}
            onClick={() => {
              navigate("/login");
              toggle();
            }}
          >
            Login
          </Button>
          <Button
            variant="filled"
            color={Colors.PurplePrimary}
            leftSection={<IconUserPlus size={20} />}
            onClick={() => {
              navigate("/signup");
              toggle();
            }}
          >
            Sign Up
          </Button>
        </Stack>
      </Drawer>
    </AppShell.Header>
  );
};

export default Navbar;
