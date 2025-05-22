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

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
};

interface FaqObject {
  label: string;
  value: string;
}

const Home = () => {
  const navigate = useNavigate();
  const [hoveredCourse, setHoveredCourse] = useState<number | null>(null);

  const faqs: FaqObject[] = [
    {
      label: "How do I get started with a course?",
      value:
        "Getting started is easy! Simply browse our course catalog, select a course that interests you, and click 'Enroll Now'. You'll have immediate access to all course materials and can start learning right away.",
    },
    {
      label: "What payment methods do you accept?",
      value:
        "We accept all major credit cards (Visa, MasterCard, American Express), PayPal, and various other payment methods depending on your region. All payments are secure and encrypted.",
    },
    {
      label: "Can I get a refund if I'm not satisfied?",
      value:
        "Yes! We offer a 30-day money-back guarantee for all courses. If you're not satisfied with your purchase, you can request a full refund within 30 days of enrollment.",
    },
    {
      label: "Do you offer certificates upon completion?",
      value:
        "Yes, all our courses come with a certificate of completion. You can download your certificate as soon as you finish the course requirements.",
    },
    {
      label: "How long do I have access to a course?",
      value:
        "Once you enroll in a course, you have lifetime access to all course materials, including any future updates. You can learn at your own pace and revisit the content whenever you want.",
    },
  ];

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
            <Grid mb={50}>
              <Grid.Col span={{ base: 12, md: 6 }}>
                <motion.div {...fadeIn}>
                  <Title order={1} size={rem(48)} mb={20}>
                    Unlock Your Potential with Expert-Led Courses
                  </Title>
                  <Text size="lg" c="dimmed" mb={30}>
                    Join millions of learners worldwide and transform your
                    career with our premium online courses. Learn at your own
                    pace, anytime, anywhere.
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
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Title order={2} mb={30} mt={50}>
                Frequently Asked Questions
              </Title>
              <Accordion variant="separated" radius="md">
                {faqs.map((faq) => (
                  <Accordion.Item key={faq.label} value={faq.label}>
                    <Accordion.Control>{faq.label}</Accordion.Control>
                    <Accordion.Panel>{faq.value}</Accordion.Panel>
                  </Accordion.Item>
                ))}
              </Accordion>
            </motion.div>

            {/* Contact Section */}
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
                      <TextInput
                        label="Name"
                        placeholder="Your name"
                        required
                      />
                      <TextInput
                        label="Email"
                        placeholder="your@email.com"
                        required
                      />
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
          </Container>
        </motion.div>
      </div>
      <Footer />
    </>
  );
};

export default Home;
