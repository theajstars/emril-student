import React from "react";
import { Box, Container, Grid } from "@mantine/core";
import styles from "./Home2.module.scss";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { StudentWorkCard } from "./StudentWorkCard";
import { WhatYoullLearn } from "./WhatYoullLearn";
import { CourseContent } from "./CourseContent";
import { GetAccess } from "./GetAccess";
import { Footer } from "./Footer";
import { TeachersSection } from "./TeachersSection";
import { Testimonials } from "./Testimonials";

const Home2: React.FC = () => {
  return (
    <Box className={styles.wrapper}>
      <Container size="xl" className={styles.inner}>
        <Header />

        <Grid gutter={40}>
          {/* Left Column */}
          <Grid.Col span={{ base: 12, lg: 7 }}>
            <Box className={styles.heroSection} p="xl">
              <Hero />
            </Box>
            <GetAccess />
            <Testimonials />
          </Grid.Col>

          {/* Right Column */}
          <Grid.Col span={{ base: 12, lg: 5 }}>
            <StudentWorkCard />
            <WhatYoullLearn />
            <CourseContent />
          </Grid.Col>
        </Grid>

        <TeachersSection />

        <Footer />
      </Container>
    </Box>
  );
};

export default Home2;
