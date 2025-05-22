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
    { label: "Categories", path: "/categories" },
    { label: "Teach", path: "/teach" },
  ];

  return (
    <AppShell.Header
      style={{
        backgroundColor: scrolled ? theme.white : "transparent",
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
            c={Colors.PurplePrimary}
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
              style={{ color: theme.colors.gray[7] }}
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

          {/* Auth Menu */}
          <Menu
            shadow="md"
            width={200}
            position="bottom-end"
            transitionProps={{ transition: "pop-top-right" }}
          >
            <Menu.Target>
              <Button
                variant="subtle"
                leftSection={<IconUser size={20} />}
                rightSection={<IconChevronDown size={16} />}
              >
                Account
              </Button>
            </Menu.Target>
            <Menu.Dropdown>
              <Menu.Item
                leftSection={<IconLogin size={14} />}
                onClick={() => navigate("/login")}
              >
                Login
              </Menu.Item>
              <Menu.Item
                leftSection={<IconUserPlus size={14} />}
                onClick={() => navigate("/signup")}
              >
                Sign Up
              </Menu.Item>
              <Menu.Divider />
              <Menu.Item
                leftSection={<IconDashboard size={14} />}
                onClick={() => navigate("/dashboard")}
              >
                Go to Dashboard
              </Menu.Item>
            </Menu.Dropdown>
          </Menu>

          {/* User Menu (shown when logged in) */}
          <Menu
            shadow="md"
            width={200}
            position="bottom-end"
            transitionProps={{ transition: "pop-top-right" }}
          >
            <Menu.Target>
              <Avatar
                radius="xl"
                size="sm"
                src="https://raw.githubusercontent.com/mantinedev/mantine/master/.demo/avatars/avatar-8.png"
                style={{ cursor: "pointer" }}
              />
            </Menu.Target>
            <Menu.Dropdown>
              <Menu.Item leftSection={<IconUser size={14} />}>
                Profile
              </Menu.Item>
              <Menu.Item leftSection={<IconBookmark size={14} />}>
                My Courses
              </Menu.Item>
              <Menu.Item leftSection={<IconSettings size={14} />}>
                Settings
              </Menu.Item>
              <Menu.Divider />
              <Menu.Item leftSection={<IconLogout size={14} />} color="red">
                Logout
              </Menu.Item>
            </Menu.Dropdown>
          </Menu>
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
