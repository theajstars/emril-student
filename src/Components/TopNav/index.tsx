import { Container } from "@mui/material";
import React, { useEffect, useState } from "react";

import { Burger, Button, Group } from "@mantine/core";
import { useDisclosure, useWindowScroll } from "@mantine/hooks";

import { motion } from "framer-motion";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Colors, LogoSmall } from "../../Lib/data";
import "./styles.scss";
import { RouteList } from "../../Lib/routes";

const TopNav: React.FC = () => {
  const navigate = useNavigate();
  const [opened, { toggle }] = useDisclosure(false);
  const [active, setActive] = useState(RouteList[0].link);
  const [scroll] = useWindowScroll();
  const location = useLocation();

  const handleLogout = () => {
    // TODO: Implement logout functionality
    localStorage.removeItem("t");

    navigate("/login");
  };

  useEffect(() => {
    setActive(location.pathname);
  }, [location.pathname]);
  const items = RouteList.map((link) => (
    <Link to={link.link}>
      <Button
        key={link.label}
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
        {link.label}
      </Button>
    </Link>
  ));

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{
        opacity: 1,
        backgroundColor: scroll.y > 40 ? Colors.PurplePrimary : Colors.White,
      }}
      transition={{ duration: 0.28 }}
      className="top-nav-container"
    >
      <Container maxWidth="lg" className="content">
        <header className={"header flex-row align-center justify-between"}>
          <Link to="/">
            <img src={LogoSmall} alt="logo" className="logo" />
          </Link>
          <div className="flex-row align-center justify-between">
            <Group gap={5} visibleFrom="xs">
              {items}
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
                    "&:hover": {
                      backgroundColor:
                        scroll.y > 40
                          ? "rgba(255, 255, 255, 0.1)"
                          : "rgba(98, 0, 238, 0.1)",
                    },
                  },
                }}
              >
                Logout
              </Button>
            </Group>

            <Burger
              opened={opened}
              onClick={toggle}
              hiddenFrom="xs"
              size="sm"
            />
          </div>
        </header>
      </Container>
    </motion.div>
  );
};

export default TopNav;
