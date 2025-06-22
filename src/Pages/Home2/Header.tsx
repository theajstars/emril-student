import React from "react";
import { Group, Button, Box, Burger, Drawer, Text } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { IconSearch, IconShoppingCart, IconBrain } from "@tabler/icons-react";
import styles from "./Home2.module.scss";
import cx from "clsx";

const links = [
  { link: "#", label: "Courses" },
  { link: "#", label: "Teachers" },
  { link: "#", label: "About us" },
];

export function Header() {
  const [opened, { toggle }] = useDisclosure(false);

  const items = links.map((link) => (
    <a
      key={link.label}
      href={link.link}
      className={styles.link}
      onClick={(event) => event.preventDefault()}
    >
      {link.label}
    </a>
  ));

  return (
    <header className={styles.header}>
      <Group justify="space-between" h="100%">
        <Group>
          <IconBrain size={30} color="var(--home2-accent-green)" />
          <Text fw={700} fz="lg" className={styles.logoText}>
            D-SCHOOL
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
          <Button
            variant="default"
            radius="xl"
            size="md"
            className={styles.signInButton}
          >
            Sign In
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
          <Button variant="default" radius="xl" fullWidth>
            Sign In
          </Button>
        </Group>
      </Drawer>
    </header>
  );
}
