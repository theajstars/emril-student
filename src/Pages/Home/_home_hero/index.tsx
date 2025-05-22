import { useNavigate } from "react-router-dom";

import { Grid, Title, Text, Button, Image, rem } from "@mantine/core";

import { motion } from "framer-motion";

import { Colors } from "../../../Lib/data";

import { IconPlayerPlay } from "@tabler/icons-react";

export default function HomeHero() {
  const navigate = useNavigate();
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 },
  };
  return (
    <Grid mb={50}>
      <Grid.Col span={{ base: 12, md: 6 }}>
        <motion.div {...fadeIn}>
          <Title order={1} size={rem(48)} mb={20}>
            Unlock Your Potential with Expert-Led Courses
          </Title>
          <Text size="lg" c="dimmed" mb={30}>
            Join millions of learners worldwide and transform your career with
            our premium online courses. Learn at your own pace, anytime,
            anywhere.
          </Text>
          <Button
            size="lg"
            color={Colors.PurplePrimary}
            leftSection={<IconPlayerPlay size={20} />}
            onClick={() => navigate("/courses")}
          >
            Start Learning Now
          </Button>
        </motion.div>
      </Grid.Col>
      <Grid.Col span={{ base: 12, md: 6 }}>
        <motion.div
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <Image
            radius="md"
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800"
            alt="Learning"
          />
        </motion.div>
      </Grid.Col>
    </Grid>
  );
}
