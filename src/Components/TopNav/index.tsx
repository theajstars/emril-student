import { Container } from "@mui/material";
import React, { useEffect, useState, useContext } from "react";

import { Burger, Button, Group, ActionIcon, Tooltip } from "@mantine/core";
import { useDisclosure, useWindowScroll } from "@mantine/hooks";
import { IconSun, IconMoon } from "@tabler/icons-react";
import { IconSearch } from "@tabler/icons-react";
import { Modal, TextInput, Stack } from "@mantine/core";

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

const TopNav: React.FC = () => {
  const navigate = useNavigate();
  const context = useContext(AllFatherContext);
  const [opened, { toggle }] = useDisclosure(false);
  const [active, setActive] = useState(RouteList[0].link);
  const [scroll] = useWindowScroll();
  const location = useLocation();
  const { t } = useTranslation();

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
              color={
                scroll.y > 40
                  ? Colors.White
                  : theme === "dark"
                  ? "var(--text-primary)"
                  : Colors.PurplePrimary
              }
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
    </motion.div>
  );
};

export default TopNav;
