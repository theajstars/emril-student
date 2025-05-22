import { useEffect, useState } from "react";

import { Grid2Props as GridProps, Grid2 as MuiGrid } from "@mui/material";
import { motion } from "framer-motion";
import {
  Container,
  Title,
  Text,
  Button,
  Grid,
  Card,
  Badge,
  Group,
  Image,
  ActionIcon,
  Overlay,
  rem,
  TextInput,
  Textarea,
  Stack,
  Accordion,
  Paper,
  SimpleGrid,
  AppShell,
} from "@mantine/core";
import {
  IconPlayerPlay,
  IconBookmark,
  IconStar,
  IconUsers,
  IconMail,
  IconPhone,
  IconMapPin,
} from "@tabler/icons-react";
import { useNavigate } from "react-router-dom";
import { Colors } from "../../Lib/data";
import Navbar from "../../Components/Navbar";
import Footer from "../../Components/Footer";
import { usePerformRequest } from "../../Lib/usePerformRequest";
import { PaginatedResponse } from "../../Lib/responses";
import { PlanProps } from "../../Lib/types";
import { Endpoints } from "../../Lib/endpoints";
import PlanCard from "../../Components/PlanCard";
import HomeContact from "./_home_contact";
import HomeFAQ from "./_home_faq";
import HomeHero from "./_home_hero";
const Home = () => {
  const navigate = useNavigate();
  const [hoveredCourse, setHoveredCourse] = useState<number | null>(null);

  const featuredCourses = [
    {
      id: 1,
      title: "Complete Web Development Bootcamp",
      instructor: "Sarah Johnson",
      rating: 4.8,
      students: 15234,
      price: 89.99,
      image:
        "https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=800",
      tags: ["Web Development", "JavaScript", "React"],
    },
    {
      id: 2,
      title: "Advanced Machine Learning Specialization",
      instructor: "Dr. Michael Chen",
      rating: 4.9,
      students: 8765,
      price: 129.99,
      image:
        "https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=800",
      tags: ["AI", "Python", "Data Science"],
    },
    {
      id: 3,
      title: "UI/UX Design Masterclass",
      instructor: "Emma Wilson",
      rating: 4.7,
      students: 12543,
      price: 74.99,
      image:
        "https://images.unsplash.com/photo-1559028012-481c04fa702d?auto=format&fit=crop&w=800",
      tags: ["Design", "Figma", "User Experience"],
    },
  ];

  const [duration, setDuration] = useState<"monthly" | "yearly">("monthly");
  const [selectedPlan, setSelectedPlan] = useState<string | null>("");
  const { data: plans, isLoading: isLoadingPlans } = usePerformRequest<
    PaginatedResponse<PlanProps[]>
  >({
    method: Endpoints.GetPlans(1, 30).method,
    route: Endpoints.GetPlans(1, 30).route,
  });

  const gridProps: GridProps = {
    size: {
      xs: 12,
      sm: 6,
      md: 4,
      lg: 4,
      xl: 3,
    },
  };
  return (
    <>
      <AppShell>
        <Navbar />
      </AppShell>
      <div style={{ marginTop: "80px" }}>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <Container size="lg">
            {/* Hero Section */}
            <HomeHero />

            <Title order={2} mb={5} c={Colors.PurplePrimary}>
              Plans
            </Title>

            <MuiGrid {...gridProps} container spacing={3}>
              {plans?.data?.map((plan) => (
                <MuiGrid key={plan.id} {...gridProps}>
                  <PlanCard
                    key={plan.id}
                    plan={plan}
                    duration={duration}
                    isSelected={plan.id === selectedPlan}
                    onSelect={() => setSelectedPlan(plan.id)}
                  />
                </MuiGrid>
              ))}
            </MuiGrid>

            {/* Featured Courses Section */}
            <Grid display="none">
              {featuredCourses.map((course) => (
                <Grid.Col span={{ base: 12, sm: 6, md: 4 }} key={course.id}>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Card
                      shadow="sm"
                      padding="lg"
                      radius="md"
                      style={{ position: "relative" }}
                      onMouseEnter={() => setHoveredCourse(course.id)}
                      onMouseLeave={() => setHoveredCourse(null)}
                    >
                      <Card.Section>
                        <Image
                          src={course.image}
                          height={160}
                          alt={course.title}
                        />
                        {hoveredCourse === course.id && (
                          <Overlay color="#000" backgroundOpacity={0.6} center>
                            <Button
                              variant="white"
                              color="dark"
                              leftSection={<IconPlayerPlay size={16} />}
                            >
                              Preview Course
                            </Button>
                          </Overlay>
                        )}
                      </Card.Section>

                      <Group justify="space-between" mt="md" mb="xs">
                        <Text fw={500} lineClamp={2}>
                          {course.title}
                        </Text>
                        <ActionIcon variant="subtle" color="gray">
                          <IconBookmark size={20} />
                        </ActionIcon>
                      </Group>

                      <Text size="sm" c="dimmed" mb="sm">
                        {course.instructor}
                      </Text>

                      <Group gap={8} mb="md">
                        <Badge color="yellow" variant="light">
                          <Group gap={4}>
                            <IconStar size={12} />
                            {course.rating}
                          </Group>
                        </Badge>
                        <Badge color="blue" variant="light">
                          <Group gap={4}>
                            <IconUsers size={12} />
                            {course.students.toLocaleString()}
                          </Group>
                        </Badge>
                      </Group>

                      <Group gap={8}>
                        {course.tags.map((tag) => (
                          <Badge
                            key={tag}
                            variant="dot"
                            color={Colors.PurplePrimary}
                          >
                            {tag}
                          </Badge>
                        ))}
                      </Group>

                      <Button
                        variant="light"
                        color={Colors.PurplePrimary}
                        fullWidth
                        mt="md"
                        radius="md"
                      >
                        ${course.price}
                      </Button>
                    </Card>
                  </motion.div>
                </Grid.Col>
              ))}
            </Grid>

            {/* FAQ Section */}
            <HomeFAQ />

            <HomeContact />
          </Container>
        </motion.div>
      </div>
      <Footer />
    </>
  );
};

export default Home;
