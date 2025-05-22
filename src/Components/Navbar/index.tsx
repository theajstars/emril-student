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
  useComputedColorScheme,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  IconSearch,
  IconShoppingCart,
  IconUser,
  IconSun,
  IconMoonStars,
  IconBookmark,
  IconSettings,
  IconLogout,
} from "@tabler/icons-react";
import { Colors } from "../../Lib/data";

const Navbar = () => {
  const [opened, { toggle }] = useDisclosure();
  const [scrolled, setScrolled] = useState(false);
  const theme = useMantineTheme();
  const navigate = useNavigate();
  const computedColorScheme = useComputedColorScheme("light");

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
    <AppShell>
      <AppShell.Header
        style={{
          backgroundColor: scrolled ? theme.white : "transparent",
          borderBottom: scrolled ? `1px solid ${theme.colors.gray[2]}` : "none",
          transition: "all 0.3s ease",
        }}
      >
        <Group h="100%" px="md" justify="space-between">
          <Group>
            <Burger
              opened={opened}
              onClick={toggle}
              hiddenFrom="sm"
              size="sm"
            />
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Text
                size="xl"
                fw={700}
                c={Colors.PurplePrimary}
                onClick={() => navigate("/")}
                style={{ cursor: "pointer" }}
              >
                EmrilLearn
              </Text>
            </motion.div>
          </Group>

          <Group gap="xl" visibleFrom="sm">
            {navItems.map((item) => (
              <motion.div
                key={item.label}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <UnstyledButton
                  onClick={() => navigate(item.path)}
                  style={{ color: theme.colors.gray[7] }}
                >
                  {item.label}
                </UnstyledButton>
              </motion.div>
            ))}
          </Group>

          <Group>
            <ActionIcon
              variant="default"
              size="lg"
              radius="md"
              aria-label="Search"
            >
              <IconSearch style={{ width: rem(20), height: rem(20) }} />
            </ActionIcon>

            <ActionIcon
              variant="default"
              size="lg"
              radius="md"
              aria-label="Cart"
            >
              <IconShoppingCart style={{ width: rem(20), height: rem(20) }} />
            </ActionIcon>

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
                />
              </Menu.Target>
              <Menu.Dropdown>
                <Menu.Item leftSection={<IconUser size={14} />}>
                  Profile
                </Menu.Item>
                <Menu.Item leftSection={<IconBookmark size={14} />}>
                  Saved Courses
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
              <motion.div
                key={item.label}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Button
                  variant="subtle"
                  size="xl"
                  onClick={() => {
                    navigate(item.path);
                    toggle();
                  }}
                >
                  {item.label}
                </Button>
              </motion.div>
            ))}
          </Stack>
        </Drawer>
      </AppShell.Header>
    </AppShell>
  );
};

export default Navbar;
