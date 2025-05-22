import React, { useState } from "react";
import { Container } from "@mui/material";

import { Burger, Button, Group } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";

import "./styles.scss";
import { Colors, LogoSmall } from "../../Lib/data";
import { Link } from "react-router-dom";
const links = [
  { link: "/about", label: "Features" },
  { link: "/pricing", label: "Pricing" },
  { link: "/learn", label: "Learn" },
  { link: "/community", label: "Community" },
];

const TopNav: React.FC = () => {
  const [opened, { toggle }] = useDisclosure(false);
  const [active, setActive] = useState(links[0].link);

  const items = links.map((link) => (
    <Link to={link.link}>
      <Button
        key={link.label}
        className={"link"}
        size="xs"
        fz={14}
        color={Colors.PurplePrimary}
        variant={active === link.link ? "filled" : "subtle"}
        onClick={(event) => {
          event.preventDefault();
          setActive(link.link);
        }}
      >
        {link.label}
      </Button>
    </Link>
  ));

  return (
    <div className="top-nav-container">
      <Container maxWidth="lg" className="content">
        <header className={"header flex-row align-center justify-between"}>
          <img src={LogoSmall} alt="logo" className="logo" />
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
    </div>
  );
};

export default TopNav;
