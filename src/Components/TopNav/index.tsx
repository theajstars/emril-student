import { Container } from "@mui/material";
import React, { useEffect, useState, useContext } from "react";

import {
  Burger,
  Button,
  Group,
  ActionIcon,
  Tooltip,
  Drawer,
  Stack,
  Text,
  Avatar,
  Menu,
} from "@mantine/core";
import { useDisclosure, useWindowScroll, useMediaQuery } from "@mantine/hooks";
import { IconSun, IconMoon } from "@tabler/icons-react";
import { IconSearch } from "@tabler/icons-react";
import { Modal, TextInput } from "@mantine/core";
import { Card, Title } from "@mantine/core";
import { AnimatePresence, motion as framerMotion } from "framer-motion";
import { IconX } from "@tabler/icons-react";
import { IconMenu2 } from "@tabler/icons-react";

import { motion } from "framer-motion";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Colors, LogoSmall } from "../../Lib/data";
import { AllFatherContext } from "../../App";
import "./styles.scss";
import { RouteList } from "../../Lib/routes";
import { useTranslation } from "react-i18next";
import LanguageSelector from "../../Lib/i18n/LanguageSelector";
import { PerformRequest } from "../../Lib/usePerformRequest";
import { NonPaginatedResponse } from "../../Lib/responses";
import { CourseProps } from "../../Lib/types";
import { Endpoints } from "../../Lib/endpoints";
import { useForm } from "@mantine/form";
import { DefaultWarningNotification } from "../../Lib/methods";
import { useMantineColorScheme } from "@mantine/core";

const TopNav: React.FC = () => {
  const navigate = useNavigate();
  const context = useContext(AllFatherContext);
  const [opened, { toggle }] = useDisclosure(false);
  const [active, setActive] = useState(RouteList[0].link);
  const [scroll] = useWindowScroll();
  const location = useLocation();
  const { t } = useTranslation();
  const isMobile = useMediaQuery("(max-width: 1100px)");
  const [drawerOpened, setDrawerOpened] = useState(false);

  const { theme, toggleTheme } = context || {
    theme: "light",
    toggleTheme: () => {},
  };

  const searchForm = useForm({
    initialValues: {
      search: "",
    },
    validate: {
      search: (value) =>
        value && value.length > 0 ? null : t("error.required"),
    },
  });
  const [
    isSearchResultsOpen,
    { open: OpenSearchResults, close: CloseSearchResults },
  ] = useDisclosure(false);
  const [isLoading, setLoading] = useState(false);
  const [searchModalOpened, setSearchModalOpened] = useState(false);

  const [searchResults, setSearchResults] = useState<CourseProps[]>([]);
  const SearchForCourses = async (search: string) => {
    setLoading(true);
    const r = await PerformRequest<NonPaginatedResponse<CourseProps[]>>({
      method: Endpoints.GetSearchCourses().method,
      route: Endpoints.GetSearchCourses().route,
      data: { search },
      callback: () => {
        setLoading(false);
      },
    });
    setLoading(false);
    if (r) {
      if (r?.data?.data.length > 0) {
        setSearchModalOpened(false);
        OpenSearchResults();
        setSearchResults(r.data.data);
      } else {
        DefaultWarningNotification(t("courses.noCourses"));
      }
    }
  };

  const handleLogout = () => {
    // TODO: Implement logout functionality
    localStorage.removeItem("t");

    navigate("/login");
  };

  useEffect(() => {
    setActive(location.pathname);
  }, [location.pathname]);

  const items = RouteList.map((link) => (
    <Link to={link.link} key={link.label}>
      <Button
        className={"link"}
        size="xs"
        fz={14}
        c={
          scroll.y > 40
            ? active === link.link
              ? Colors.PurplePrimary
              : Colors.White
            : active !== link.link
            ? Colors.PurplePrimary
            : Colors.White
        }
        color={scroll.y > 40 ? Colors.White : Colors.PurplePrimary}
        variant={active === link.link ? "filled" : "subtle"}
        onClick={() => {
          setActive(link.link);
        }}
      >
        {t(`navigation.${link.label}`)}
      </Button>
    </Link>
  ));

  // Additional navigation items for Careers and Events
  const additionalItems = [
    {
      link: "/careers",
      label: "careers",
    },
    {
      link: "/events",
      label: "events",
    },
  ];

  const { colorScheme } = useMantineColorScheme();

  if (isMobile) {
    // Minimal, theme-aware mobile nav with Menu and theme toggler
    return (
      <nav className="topnav-mobile-theme">
        <Group
          justify="space-between"
          align="center"
          px={12}
          py={0}
          style={{ minHeight: 48, height: 48 }}
        >
          {/* Logo */}
          <Avatar src={LogoSmall} size={32} radius={8} alt="Logo" />
          <Group gap={2}>
            {/* Theme toggler */}
            <ActionIcon
              variant="transparent"
              size={36}
              aria-label="Toggle theme"
              onClick={toggleTheme}
            >
              {theme === "dark" ? (
                <IconSun size={20} />
              ) : (
                <IconMoon size={20} />
              )}
            </ActionIcon>
            {/* Search icon for mobile */}
            <ActionIcon
              variant="subtle"
              size={36}
              aria-label="Search"
              onClick={() => {
                setSearchModalOpened(true);
                console.log("searchModalOpened set to true");
              }}
            >
              <IconSearch size={20} />
            </ActionIcon>
            {/* TEMP DEBUG BUTTON: Always open modal */}
            <Button
              size="xs"
              onClick={() => {
                setSearchModalOpened(true);
                console.log(
                  "DEBUG: searchModalOpened set to true from debug button"
                );
              }}
            >
              DEBUG OPEN MODAL
            </Button>
            {/* Language selector */}
            <LanguageSelector scrollY={0} theme={theme} />
            {/* Burger/Menu */}
            <Menu
              shadow="md"
              width={200}
              position="bottom-end"
              withArrow
              transitionProps={{ transition: "pop", duration: 120 }}
              classNames={{ dropdown: "topnav-mobile-menu" }}
            >
              <Menu.Target>
                <ActionIcon variant="subtle" size={36} aria-label="Open menu">
                  <IconMenu2 size={22} />
                </ActionIcon>
              </Menu.Target>
              <Menu.Dropdown>
                {RouteList.map((link) => (
                  <Menu.Item
                    key={link.label}
                    leftSection={
                      <link.icon size={16} style={{ marginRight: 8 }} />
                    }
                    onClick={() => navigate(link.link)}
                    color={active === link.link ? "violet" : undefined}
                    style={{
                      fontWeight: active === link.link ? 700 : 500,
                      background:
                        active === link.link
                          ? theme === "dark"
                            ? Colors.PurplePrimary
                            : Colors.PurplePrimary + "11"
                          : undefined,
                      color: active === link.link ? Colors.White : undefined,
                    }}
                  >
                    {t(`navigation.${link.label}`)}
                  </Menu.Item>
                ))}
                {/* Add logout option */}
                <Menu.Divider />
                <Menu.Item
                  color="red"
                  onClick={handleLogout}
                  leftSection={<IconX size={16} style={{ marginRight: 8 }} />}
                  style={{ fontWeight: 700 }}
                >
                  {t("navigation.logout")}
                </Menu.Item>
              </Menu.Dropdown>
            </Menu>
          </Group>
        </Group>
      </nav>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{
        opacity: 1,
        backgroundColor:
          scroll.y > 40
            ? Colors.PurplePrimary
            : theme === "dark"
            ? "var(--bg-primary)"
            : Colors.White,
      }}
      transition={{ duration: 0.28 }}
      className="top-nav-container"
      style={{
        backdropFilter: scroll.y > 40 ? "blur(10px)" : "none",
        borderBottom:
          theme === "dark" ? "1px solid var(--border-color)" : "none",
      }}
    >
      <Container maxWidth="lg" className="content">
        <header className={"header flex-row align-center justify-between"}>
          <div style={{ display: "flex", alignItems: "center" }}>
            <Link to="/">
              <img src={LogoSmall} alt="logo" className="logo" />
            </Link>
            <ActionIcon
              variant="subtle"
              size="lg"
              style={{ marginLeft: 8 }}
              onClick={() => setSearchModalOpened(true)}
              aria-label={t("common.search")}
            >
              <IconSearch size={22} />
            </ActionIcon>
          </div>
          <div className="flex-row align-center justify-between">
            <Group gap={5} visibleFrom="xs">
              {items}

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
                  className="theme-toggle"
                  variant="subtle"
                  size="lg"
                  radius="md"
                  color={scroll.y > 40 ? Colors.White : Colors.PurplePrimary}
                  styles={{
                    root: {
                      transition: "all 0.3s ease",
                      "&:hover": {
                        backgroundColor:
                          scroll.y > 40
                            ? "rgba(255, 255, 255, 0.15)"
                            : theme === "dark"
                            ? "rgba(255, 255, 255, 0.1)"
                            : "rgba(98, 0, 238, 0.1)",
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

              {/* Language Selector */}
              <LanguageSelector scrollY={scroll.y} theme={theme} />

              <Button
                className="logout-button"
                size="xs"
                fz={14}
                c={scroll.y > 40 ? Colors.White : Colors.PurplePrimary}
                color={scroll.y > 40 ? Colors.White : Colors.PurplePrimary}
                variant="subtle"
                onClick={handleLogout}
                styles={{
                  root: {
                    transition: "all 0.2s ease-in-out",
                    "&:hover": {
                      backgroundColor:
                        scroll.y > 40
                          ? "rgba(255, 255, 255, 0.1)"
                          : theme === "dark"
                          ? "rgba(255, 255, 255, 0.1)"
                          : "rgba(98, 0, 238, 0.1)",
                    },
                  },
                }}
              >
                {t("navigation.logout")}
              </Button>
            </Group>

            <Burger
              opened={opened}
              onClick={toggle}
              hiddenFrom="xs"
              size="sm"
              color={Colors.PurplePrimary}
            />
          </div>
        </header>
      </Container>
      <Modal
        opened={searchModalOpened}
        onClose={() => setSearchModalOpened(false)}
        size="lg"
        centered
        title={t("common.search")}
        overlayProps={{ blur: 3, opacity: 0.15 }}
        radius="lg"
        padding="xl"
      >
        <form
          onSubmit={searchForm.onSubmit(({ search }) =>
            SearchForCourses(search)
          )}
        >
          <Stack gap="md">
            <TextInput
              placeholder={t("common.search")}
              size="lg"
              leftSection={<IconSearch size={20} />}
              {...searchForm.getInputProps("search")}
              autoFocus
              disabled={isLoading}
            />
            <Button
              type="submit"
              fullWidth
              size="lg"
              radius="xl"
              loading={isLoading}
              disabled={isLoading}
            >
              {t("common.search")}
            </Button>
          </Stack>
        </form>
      </Modal>

      {/* Mobile Navigation Drawer */}
      <Drawer
        opened={opened}
        onClose={toggle}
        size="100%"
        padding="xl"
        title={
          <Group justify="space-between" align="center" w="100%">
            <img src={LogoSmall} alt="logo" style={{ width: 40, height: 40 }} />
            <ActionIcon variant="subtle" size="lg" onClick={toggle}>
              <IconX size={24} />
            </ActionIcon>
          </Group>
        }
        styles={{
          header: {
            borderBottom: "1px solid var(--mantine-color-gray-3)",
            paddingBottom: "1rem",
          },
        }}
      >
        <Stack gap="lg" mt="xl">
          {/* Main Navigation Links */}
          {RouteList.map((link) => (
            <Link to={link.link} key={link.label} onClick={toggle}>
              <Button
                fullWidth
                variant={active === link.link ? "filled" : "subtle"}
                size="lg"
                justify="flex-start"
                leftSection={<link.icon size={20} />}
                styles={{
                  root: {
                    textAlign: "left",
                    padding: "1rem",
                    borderRadius: "12px",
                  },
                }}
              >
                {t(`navigation.${link.label}`)}
              </Button>
            </Link>
          ))}

          {/* Additional Navigation Links */}
          {additionalItems.map((link) => (
            <Link to={link.link} key={link.label} onClick={toggle}>
              <Button
                fullWidth
                variant={active === link.link ? "filled" : "subtle"}
                size="lg"
                justify="flex-start"
                styles={{
                  root: {
                    textAlign: "left",
                    padding: "1rem",
                    borderRadius: "12px",
                  },
                }}
              >
                {t(`navigation.${link.label}`)}
              </Button>
            </Link>
          ))}

          {/* Divider */}
          <div
            style={{
              height: "1px",
              background: "var(--mantine-color-gray-3)",
              margin: "1rem 0",
            }}
          />

          {/* Language Selector */}
          <Group justify="center">
            <LanguageSelector scrollY={scroll.y} theme={theme} />
          </Group>

          {/* Logout Button */}
          <Button
            fullWidth
            variant="subtle"
            color="red"
            size="lg"
            onClick={() => {
              toggle();
              handleLogout();
            }}
            styles={{
              root: {
                border: "1px solid var(--mantine-color-red-3)",
                borderRadius: "12px",
              },
            }}
          >
            {t("navigation.logout")}
          </Button>
        </Stack>
      </Drawer>

      {/* Search Results Modal - slides in from the left */}
      <AnimatePresence>
        {isSearchResultsOpen && (
          <framerMotion.div
            initial={{ x: "-100%", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "-100%", opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              width: "100vw",
              height: "100vh",
              zIndex: 99999,
              background: "rgba(24,18,43,0.97)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "flex-start",
              overflowY: "auto",
              padding: 0,
            }}
          >
            <div
              style={{
                width: "100%",
                maxWidth: "100vw",
                minHeight: "100vh",
                margin: 0,
                padding: "0 0 48px 0",
                background: "transparent",
                borderRadius: 0,
                boxShadow: "none",
                position: "relative",
              }}
            >
              <Group
                justify="space-between"
                align="center"
                mb={24}
                style={{
                  position: "sticky",
                  top: 0,
                  background: "rgba(24,18,43,0.97)",
                  zIndex: 100,
                  padding: "32px 40px 16px 40px",
                }}
              >
                <Title
                  order={2}
                  style={{
                    fontWeight: 900,
                    fontSize: 36,
                    color: "#fff",
                    letterSpacing: -1,
                  }}
                >
                  {t("common.search")}
                </Title>
                <ActionIcon
                  variant="subtle"
                  size="xl"
                  onClick={CloseSearchResults}
                  style={{ color: "#fff", background: "rgba(124,60,237,0.08)" }}
                  aria-label={t("common.close")}
                >
                  <IconX size={32} />
                </ActionIcon>
              </Group>
              <div
                style={{
                  width: "100%",
                  maxWidth: 900,
                  margin: "0 auto",
                  padding: "0 24px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 24,
                }}
              >
                {searchResults.map((course: any) => (
                  <Card
                    key={course.id}
                    shadow="sm"
                    padding="xl"
                    radius={12}
                    withBorder
                    style={{
                      marginBottom: 16,
                      border:
                        colorScheme === "dark"
                          ? "1.5px solid #a78bfa"
                          : "1.5px solid #ede9fe",
                      background: colorScheme === "dark" ? "#18122b" : "#fff",
                      boxShadow:
                        colorScheme === "dark"
                          ? "0 2px 16px rgba(80,0,120,0.13)"
                          : "0 2px 12px rgba(139,92,246,0.07)",
                      transition: "box-shadow 0.2s cubic-bezier(.4,0,.2,1)",
                      cursor: "pointer",
                      minHeight: 120,
                      display: "flex",
                      flexDirection: "row",
                      alignItems: "flex-start",
                      gap: 24,
                    }}
                    onClick={() => {
                      CloseSearchResults();
                      navigate(`/d/course/${course.id}`);
                    }}
                  >
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <Text
                        fw={900}
                        fz={22}
                        mb={4}
                        style={{
                          color: colorScheme === "dark" ? "#fff" : "#2d225a",
                          letterSpacing: -0.5,
                        }}
                      >
                        {course.name}
                      </Text>

                      {course.description && (
                        <Text
                          fz={15}
                          mb={8}
                          lineClamp={3}
                          style={{
                            minHeight: 44,
                            fontWeight: 500,
                            color:
                              colorScheme === "dark" ? "#c7bfff" : "#4b5563",
                          }}
                        >
                          {course.description}
                        </Text>
                      )}
                      <Group gap={16} mt={8}>
                        {typeof course.price !== "undefined" &&
                          course.price !== null && (
                            <Text
                              fz={15}
                              fw={700}
                              style={{
                                color:
                                  colorScheme === "dark"
                                    ? "#b794f4"
                                    : "#7c3aed",
                              }}
                            >
                              {course.price}
                            </Text>
                          )}
                        {typeof course.rating !== "undefined" &&
                          course.rating !== null && (
                            <Text
                              fz={15}
                              fw={700}
                              style={{
                                color:
                                  colorScheme === "dark"
                                    ? "#fde68a"
                                    : "#facc15",
                              }}
                            >
                              ★ {course.rating}
                            </Text>
                          )}
                        {typeof course.students !== "undefined" &&
                          course.students !== null && (
                            <Text
                              fz={15}
                              fw={600}
                              style={{
                                color:
                                  colorScheme === "dark"
                                    ? "#bdb4e6"
                                    : "#6b7280",
                              }}
                            >
                              {course.students} {t("courses.students")}
                            </Text>
                          )}
                      </Group>
                    </div>
                    <Button
                      size="md"
                      radius={10}
                      variant="gradient"
                      gradient={{ from: "violet", to: "blue", deg: 90 }}
                      onClick={(e) => {
                        e.stopPropagation();
                        CloseSearchResults();
                        navigate(`/d/course/${course.id}`);
                      }}
                      style={{ fontWeight: 700, minWidth: 120 }}
                    >
                      {t("courses.viewCourse")}
                    </Button>
                  </Card>
                ))}
              </div>
            </div>
          </framerMotion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default TopNav;
