import React from "react";
import { Box, Container, Grid, Paper, Text } from "@mantine/core";
import styles from "./Home2.module.scss";

const Home2: React.FC = () => {
  return (
    <Box className={styles.wrapper}>
      <Container size="xl" className={styles.inner}>
        {/* Header will go here */}

        <Grid gutter={40}>
          {/* Left Column */}
          <Grid.Col span={{ base: 12, lg: 7 }}>
            <Paper className={styles.heroSection} p="xl" radius="lg">
              <Text>Hero Content</Text>
            </Paper>
            <Box mt="xl">
              <Text>Get Access Section</Text>
            </Box>
          </Grid.Col>

          {/* Right Column */}
          <Grid.Col span={{ base: 12, lg: 5 }}>
            <Paper className={styles.sidebar} p="xl" radius="lg">
              <Text>Sidebar Content</Text>
            </Paper>
          </Grid.Col>
        </Grid>

        {/* Footer will go here */}
      </Container>
    </Box>
  );
};

export default Home2;
