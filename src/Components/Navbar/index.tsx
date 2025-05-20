import { Burger, Group } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { IconLogout, IconSwitchHorizontal } from "@tabler/icons-react";
import { useState } from "react";

import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { LogoSmall } from "../../Lib/data";
import { routelist } from "../../Lib/routes";
import "./styles.scss";
const Navbar: React.FC = () => {
  const [active, setActive] = useState("Billing");

  const [isNavOpen, { toggle: toggleNav, close: closeNav }] =
    useDisclosure(false);
  const links = routelist.map((route) => (
    <Link
      className={"link"}
      style={{
        display: isNavOpen ? "flex" : "none",
      }}
      data-active={route.label === active || undefined}
      to={route.path}
      key={route.label}
      onClick={(event) => {
        setActive(route.label);
        closeNav();
      }}
    >
      <route.icon className={"linkIcon"} stroke={1.5} />
      <motion.span
        initial={false}
        animate={{
          opacity: isNavOpen ? 1 : 0,
          display: isNavOpen ? "block" : "none",
        }}
        transition={{ duration: 0.3 }}
      >
        {route.label}
      </motion.span>
    </Link>
  ));

  return (
    <>
      <motion.nav
        className="navbar-container"
        initial={{ x: -340 }}
        animate={{ x: isNavOpen ? 0 : -280 }}
        transition={{ duration: 0.3 }}
      >
        <div className={"navbarMain"}>
          <Group className={"header"} justify="space-between">
            <img src={LogoSmall} className="logo" />
            <Burger size={21} opened={isNavOpen} onClick={toggleNav} />
          </Group>
          <div className="flex-col links">{links}</div>
        </div>

        <motion.div
          initial={false}
          animate={{
            opacity: isNavOpen ? 1 : 0,
            display: isNavOpen ? "block" : "none",
          }}
          transition={{ duration: 0.3 }}
          className={"footer"}
        >
          <a
            href="#"
            className={"link"}
            onClick={(event) => event.preventDefault()}
          >
            <IconSwitchHorizontal className={"linkIcon"} stroke={1.5} />
            <span>Change account</span>
          </a>

          <a
            href="#"
            className={"link"}
            onClick={(event) => event.preventDefault()}
          >
            <IconLogout className={"linkIcon"} stroke={1.5} />
            <span>Logout</span>
          </a>
        </motion.div>
      </motion.nav>
      <div className="nav-placeholder"></div>
    </>
  );
};
export default Navbar;
