import { IconMapPin } from "@tabler/icons-react";

import { Button, Group, Text, Textarea } from "@mantine/core";

import { SimpleGrid } from "@mantine/core";

import { TextInput } from "@mantine/core";

import { Stack } from "@mantine/core";

import { Paper } from "@mantine/core";

import { Grid } from "@mantine/core";

import { Title } from "@mantine/core";
import { IconMail, IconPhone } from "@tabler/icons-react";
import { motion } from "framer-motion";
import { Colors } from "../../../Lib/data";

export default function HomeContact() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <Title order={2} mb={30} mt={50}>
        Contact Us
      </Title>
      <Grid>
        <Grid.Col span={{ base: 12, md: 6 }}>
          <Paper shadow="sm" p="xl" radius="md">
            <Stack>
              <TextInput label="Name" placeholder="Your name" required />
              <TextInput label="Email" placeholder="your@email.com" required />
              <TextInput
                label="Subject"
                placeholder="How can we help?"
                required
              />
              <Textarea
                label="Message"
                placeholder="Your message"
                minRows={4}
                required
              />
              <Button color={Colors.PurplePrimary} fullWidth>
                Send Message
              </Button>
            </Stack>
          </Paper>
        </Grid.Col>
        <Grid.Col span={{ base: 12, md: 6 }}>
          <SimpleGrid cols={1} spacing="xl">
            <Paper shadow="sm" p="xl" radius="md">
              <Group>
                <IconMail size={24} color={Colors.PurplePrimary} />
                <div>
                  <Text fw={500}>Email</Text>
                  <Text size="sm" c="dimmed">
                    support@emrillearn.com
                  </Text>
                </div>
              </Group>
            </Paper>
            <Paper shadow="sm" p="xl" radius="md">
              <Group>
                <IconPhone size={24} color={Colors.PurplePrimary} />
                <div>
                  <Text fw={500}>Phone</Text>
                  <Text size="sm" c="dimmed">
                    +1 (555) 123-4567
                  </Text>
                </div>
              </Group>
            </Paper>
            <Paper shadow="sm" p="xl" radius="md">
              <Group>
                <IconMapPin size={24} color={Colors.PurplePrimary} />
                <div>
                  <Text fw={500}>Address</Text>
                  <Text size="sm" c="dimmed">
                    123 Learning Street, Education City, ED 12345
                  </Text>
                </div>
              </Group>
            </Paper>
          </SimpleGrid>
        </Grid.Col>
      </Grid>
    </motion.div>
  );
}
