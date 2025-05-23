import React, { useEffect, useState } from "react";
import { Container } from "@mui/material";

import { Burger, Button, Group } from "@mantine/core";
import { useDisclosure, useWindowScroll } from "@mantine/hooks";

import "./styles.scss";
import { Colors, LogoSmall } from "../../Lib/data";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
const links = [
  { link: "/about", label: "Features" },
  { link: "/plans", label: "Plans" },
  { link: "/learn", label: "Learn" },
  { link: "/community", label: "Community" },
];

const TopNav: React.FC = () => {
  const [opened, { toggle }] = useDisclosure(false);
  const [active, setActive] = useState(links[0].link);
  const [scroll] = useWindowScroll();
  const location = useLocation();
  useEffect(() => {
    setActive(location.pathname);
  }, [location.pathname]);
  const items = links.map((link) => (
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
