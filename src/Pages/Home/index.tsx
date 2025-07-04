import "@fontsource/inter/index.css";
import "@fontsource/montserrat/index.css";
import {
  ActionIcon,
  Avatar,
  Badge,
  Button,
  Card,
  Container,
  Grid,
  Group,
  Image,
  Modal,
  Stack,
  Text,
  TextInput,
  useMantineTheme,
} from "@mantine/core";
import {
  IconArrowRight,
  IconBook,
  IconClock,
  IconMenu2,
  IconSchool,
  IconSearch,
  IconTrophy,
  IconUser,
  IconUsers,
  IconVideo,
  IconX,
} from "@tabler/icons-react";
import { motion } from "framer-motion";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import "./styles.scss";
import { useNavigate } from "react-router-dom";
import { LogoSmall } from "../../Lib/data";
import JumboStudents from "../../Assets/IMG/jumbo-students.jpg";
import MegaLoader from "../../Components/MegaLoader";

const Home3: React.FC = () => {
  const navigate = useNavigate();
  const theme = useMantineTheme();
  const { t } = useTranslation();
  const [mobileMenuOpened, setMobileMenuOpened] = useState(false);
  const [searchModalOpened, setSearchModalOpened] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [expanded, setExpanded] = useState<number | null>(null);
  const [testimonialExpanded, setTestimonialExpanded] = useState<number | null>(
    null
  );
  const [isSticky, setIsSticky] = useState(false);
  const [loading, setLoading] = useState(true);

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const hero = document.getElementById("home");
      if (!hero) return;
      const heroBottom = hero.getBoundingClientRect().bottom;
      setIsSticky(heroBottom <= 0);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Medical Student",
      avatar:
        "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
      text: t("home.testimonials.medicalStudent"),
      rating: 5,
    },
    {
      name: "Michael Chen",
      role: "Engineering Student",
      avatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      text: t("home.testimonials.engineeringStudent"),
      rating: 5,
    },
    {
      name: "Emily Rodriguez",
      role: "Law Student",
      avatar:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      text: t("home.testimonials.lawStudent"),
      rating: 5,
    },
  ];

  const courses = [
    {
      id: 1,
      title: "Advanced Medical Sciences",
      instructor: "Dr. Sarah Johnson",
      duration: "12 weeks",
      students: 1247,
      rating: 4.9,
      price: "$299",
      originalPrice: "$399",
      image:
        "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=400&h=250&fit=crop",
      category: "Medical",
      level: "Advanced",
    },
    {
      id: 2,
      title: "Engineering Fundamentals",
      instructor: "Prof. Michael Chen",
      duration: "8 weeks",
      students: 892,
      rating: 4.8,
      price: "$199",
      originalPrice: "$249",
      image:
        "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&h=250&fit=crop",
      category: "Engineering",
      level: "Intermediate",
    },
    {
      id: 3,
      title: "Legal Studies & Practice",
      instructor: "Attorney Emily Rodriguez",
      duration: "10 weeks",
      students: 567,
      rating: 4.7,
      price: "$249",
      originalPrice: "$299",
      image:
        "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=400&h=250&fit=crop",
      category: "Law",
      level: "Beginner",
    },
    {
      id: 4,
      title: "Computer Science Essentials",
      instructor: "Dr. Alex Thompson",
      duration: "6 weeks",
      students: 2156,
      rating: 4.9,
      price: "$179",
      originalPrice: "$229",
      image:
        "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=400&h=250&fit=crop",
      category: "Technology",
      level: "Beginner",
    },
  ];

  const stats = [
    {
      label: t("home.stats.activeStudents"),
      value: "50,000+",
      icon: IconUsers,
    },
    {
      label: t("home.stats.expertInstructors"),
      value: "200+",
      icon: IconSchool,
    },
    { label: t("home.stats.liveSessions"), value: "1000+", icon: IconClock },
    { label: t("home.stats.successRate"), value: "95%", icon: IconTrophy },
  ];

  const features = [
    {
      icon: IconVideo,
      title: t("home.features.liveSessions"),
      description: t("home.features.liveSessionsDesc"),
    },
    {
      icon: IconBook,
      title: t("home.features.comprehensiveMaterials"),
      description: t("home.features.comprehensiveMaterialsDesc"),
    },
    {
      icon: IconUsers,
      title: t("home.features.communityLearning"),
      description: t("home.features.communityLearningDesc"),
    },
    {
      icon: IconClock,
      title: t("home.features.flexibleScheduling"),
      description: t("home.features.flexibleSchedulingDesc"),
    },
  ];

  // Teacher and student profiles for the grid
  const profiles = [
    {
      name: "Dr. Sarah Johnson",
      avatar:
        "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
      title: "Lead Medical Sciences Instructor",
      description:
        "PhD in Biomedical Sciences from Harvard. 15+ years teaching and research in medical education. Published author in top journals. Specializes in human physiology, clinical research, and student mentorship. Former Chief Resident at Boston General Hospital. Skills: Medical Research, Clinical Practice, Academic Writing, Mentorship.",
    },
    {
      name: "Prof. Michael Chen",
      avatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      title: "Engineering Fundamentals Instructor",
      description:
        "MSc in Mechanical Engineering, MIT. 10+ years in academia and industry. Led engineering teams at Tesla and SpaceX. Passionate about hands-on learning and robotics. Skills: Mechanical Design, Robotics, CAD, Project Management, STEM Education.",
    },
    {
      name: "Attorney Emily Rodriguez",
      avatar:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      title: "Law & Legal Studies Instructor",
      description:
        "JD from Yale Law School. Practiced at top law firms in New York. 8+ years teaching law and ethics. Expert in legal research, litigation, and public speaking. Skills: Legal Research, Litigation, Ethics, Public Speaking, Academic Leadership.",
    },
    {
      name: "Sarah Williams",
      avatar:
        "https://images.unsplash.com/photo-1511367461989-f85a21fda167?w=150&h=150&fit=crop&crop=face",
      title: "Student Ambassador",
      description:
        "BSc in Computer Science, Emril Academy. Dean's List 2022-2024. Led the student coding club and organized multiple hackathons. Passionate about peer mentoring and community building. Skills: Python, JavaScript, Public Speaking, Event Organization, Peer Tutoring.",
    },
  ];

  return (
    <>
      <motion.div
        initial={{ opacity: 1 }}
        animate={{
          opacity: loading ? 1 : 0,
          pointerEvents: loading ? "auto" : "none",
        }}
        transition={{ duration: 0.5 }}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100vw",
          height: "100vh",
          background: "linear-gradient(120deg, #18122B 60%, #a78bfa 100%)",
          zIndex: 9999,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <MegaLoader size={64} color="violet" type="bars" />
      </motion.div>
      <div
        className="home-container"
        style={{ opacity: loading ? 0 : 1, transition: "opacity 0.5s" }}
      >
        {/* Header */}
        <header className={`header${isSticky ? " sticky-header" : ""}`}>
          <Container size="xl">
            <Group justify="space-between" align="center" h={80}>
              {/* Logo */}
              <Group gap="md">
                <img className="logo" src={LogoSmall} alt="" />
              </Group>

              {/* Desktop Navigation */}
              <Group gap="xl" className="nav-desktop">
                <Text component="a" href="#home" className="nav-link">
                  {t("navigation.home")}
                </Text>
                <Text component="a" href="#courses" className="nav-link">
                  {t("navigation.courses")}
                </Text>
                <Text component="a" href="#about" className="nav-link">
                  {t("navigation.about")}
                </Text>
                <Text component="a" href="#testimonials" className="nav-link">
                  {t("navigation.testimonials")}
                </Text>
                <Text component="a" href="#contact" className="nav-link">
                  {t("navigation.contact")}
                </Text>
              </Group>

              {/* Header Actions */}
              <Group gap="md" className="header-actions">
                <ActionIcon
                  variant="subtle"
                  size="lg"
                  onClick={() => setSearchModalOpened(true)}
                  className="search-btn"
                >
                  <IconSearch size={20} />
                </ActionIcon>
                <Button
                  onClick={() => navigate("/login")}
                  variant="outline"
                  radius="xl"
                  size="md"
                >
                  {t("auth.signIn")}
                </Button>
                <Button
                  radius="xl"
                  size="md"
                  className="cta-button"
                  onClick={() => navigate("/d")}
                >
                  {t("home.hero.getStarted")}
                </Button>
              </Group>

              {/* Mobile Menu Button */}
              <ActionIcon
                variant="subtle"
                size="lg"
                className="mobile-menu-btn"
                onClick={() => setMobileMenuOpened(true)}
              >
                <IconMenu2 size={24} />
              </ActionIcon>
            </Group>
          </Container>
        </header>

        {/* Offset for sticky header (only when sticky) */}
        {isSticky && <div className="header-offset" />}

        {/* Mobile Menu */}
        <Modal
          opened={mobileMenuOpened}
          onClose={() => setMobileMenuOpened(false)}
          fullScreen
          transitionProps={{ transition: "fade", duration: 200 }}
          className="mobile-menu-modal"
          withCloseButton={false}
        >
          <Container size="xl" h="100%">
            <Group justify="space-between" align="center" h={80}>
              <img
                src={LogoSmall}
                alt="Emril Academy Logo"
                style={{
                  width: 50,
                  height: 50,
                  borderRadius: 12,
                  objectFit: "contain",
                }}
              />
              <ActionIcon
                variant="subtle"
                size="lg"
                onClick={() => setMobileMenuOpened(false)}
              >
                <IconX size={24} />
              </ActionIcon>
            </Group>
            <Stack gap="xl" mt={60} className="mobile-nav">
              <Text component="a" href="#home" className="mobile-nav-link">
                {t("navigation.home")}
              </Text>
              <Text component="a" href="#courses" className="mobile-nav-link">
                {t("navigation.courses")}
              </Text>
              <Text component="a" href="#about" className="mobile-nav-link">
                {t("navigation.about")}
              </Text>
              <Text
                component="a"
                href="#testimonials"
                className="mobile-nav-link"
              >
                {t("navigation.testimonials")}
              </Text>
              <Text component="a" href="#contact" className="mobile-nav-link">
                {t("navigation.contact")}
              </Text>
              <Group gap="md" mt="xl">
                <Button
                  variant="outline"
                  radius="xl"
                  size="md"
                  fullWidth
                  onClick={() => {
                    setMobileMenuOpened(false);
                    navigate("/login");
                  }}
                >
                  {t("auth.signIn")}
                </Button>
                <Button
                  radius="xl"
                  size="md"
                  fullWidth
                  className="cta-button"
                  onClick={() => {
                    setMobileMenuOpened(false);
                    navigate("/d");
                  }}
                >
                  {t("home.hero.getStarted")}
                </Button>
              </Group>
            </Stack>
          </Container>
        </Modal>

        {/* Search Modal */}
        <Modal
          opened={searchModalOpened}
          onClose={() => setSearchModalOpened(false)}
          size="lg"
          centered
          title={t("common.search")}
        >
          <Stack gap="md">
            <TextInput
              placeholder={t("common.search")}
              size="lg"
              leftSection={<IconSearch size={20} />}
            />
            <Button fullWidth size="lg" radius="xl">
              {t("common.search")}
            </Button>
          </Stack>
        </Modal>

        {/* Hero Section */}
        <section id="home" className="hero-section">
          <div className="bubbles-bg">
            <div className="bubble bubble1" />
            <div className="bubble bubble2" />
            <div className="bubble bubble3" />
            <div className="bubble bubble4" />
            <div className="bubble bubble5" />
          </div>
          <div className="hero-bg-blob" />
          <Container size="xl">
            <Grid gutter={60} align="center">
              <Grid.Col span={{ base: 12, md: 6 }}>
                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8 }}
                >
                  <Stack gap="xl">
                    <div className="hero-badge">
                      <Badge
                        size="lg"
                        variant="gradient"
                        gradient={{ from: "violet", to: "blue", deg: 90 }}
                        radius="xl"
                        px={16}
                        py={8}
                        style={{
                          fontWeight: 700,
                          fontSize: "1.1rem",
                          boxShadow: "0 2px 12px rgba(139,92,246,0.12)",
                        }}
                      >
                        <span role="img" aria-label="star">
                          ⭐
                        </span>{" "}
                        Trusted by 50,000+ students
                      </Badge>
                    </div>
                    <div className="hero-content">
                      <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                      >
                        <Text
                          size="3.2rem"
                          fw={900}
                          lh={1.15}
                          className="hero-title"
                          style={{ letterSpacing: "-0.03em" }}
                        >
                          Transform Your Education with{" "}
                          <span className="gradient-text">Live Learning</span>
                        </Text>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.35 }}
                      >
                        <Text
                          size="lg"
                          c="dimmed"
                          mt="md"
                          className="hero-subtitle"
                        >
                          Experience the future of education with interactive
                          live sessions, expert instructors, and a community of
                          passionate learners.
                        </Text>
                      </motion.div>
                    </div>
                    <motion.div
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.8, delay: 0.5 }}
                    >
                      <Group gap="md" className="hero-actions">
                        <Button
                          size="lg"
                          radius="xl"
                          className="primary-btn"
                          onClick={() => navigate("/d")}
                          style={{
                            fontWeight: 700,
                            fontSize: "1.15rem",
                            boxShadow: "0 2px 12px rgba(139,92,246,0.12)",
                          }}
                        >
                          {t("home.hero.startLearningNow")}
                          <IconArrowRight size={20} />
                        </Button>
                      </Group>
                    </motion.div>
                    <Group gap="xl" className="hero-stats">
                      {stats.map((stat, index) => (
                        <motion.div
                          key={stat.label}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.6, delay: index * 0.1 }}
                          className="stat-item"
                        >
                          <Group gap="sm">
                            <stat.icon size={24} color={theme.colors.blue[6]} />
                            <div>
                              <Text size="lg" fw={700} c="blue.6">
                                {stat.value}
                              </Text>
                              <Text size="sm" c="dimmed">
                                {stat.label}
                              </Text>
                            </div>
                          </Group>
                        </motion.div>
                      ))}
                    </Group>
                  </Stack>
                </motion.div>
              </Grid.Col>
              <Grid.Col span={{ base: 12, md: 6 }}>
                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="hero-visual"
                >
                  <div className="hero-image-container">
                    <Image
                      src={JumboStudents}
                      alt="Diverse students studying together at a table"
                      radius="lg"
                      className="hero-image"
                      style={{
                        boxShadow: "0 8px 40px 0 rgba(80,0,120,0.18)",
                        position: "relative",
                        zIndex: 2,
                      }}
                    />
                    <div className="floating-card">
                      <Group gap="sm">
                        <Avatar size="md" radius="xl">
                          <IconUser size={20} />
                        </Avatar>
                        <div>
                          <Text size="sm" fw={600}>
                            Live Session
                          </Text>
                          <Text size="xs" c="dimmed">
                            2,847 students online
                          </Text>
                        </div>
                      </Group>
                    </div>
                  </div>
                </motion.div>
              </Grid.Col>
            </Grid>
          </Container>
        </section>

        {/* Features Section */}
        <section className="features-section">
          <Container size="xl">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="section-header"
            >
              <Text
                ta="center"
                size="2rem"
                fw={700}
                mt={30}
                mb={10}
                lh={2}
                className="section-title"
              >
                {t("home.features.title")}
              </Text>
              <Text
                ta="center"
                size="lg"
                c="dimmed"
                className="section-subtitle"
              >
                Discover the advantages that make us the preferred choice for
                online education
              </Text>
            </motion.div>

            <Grid gutter={40} mt={60}>
              {features.map((feature, index) => (
                <Grid.Col key={feature.title} span={{ base: 12, sm: 6, lg: 3 }}>
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <Card className="feature-card" radius="lg" withBorder>
                      <Stack gap="md" align="center" ta="center">
                        <div className="feature-icon">
                          <feature.icon
                            size={32}
                            color={theme.colors.blue[6]}
                          />
                        </div>
                        <div>
                          <Text size="lg" fw={600} mb="xs">
                            {feature.title}
                          </Text>
                          <Text size="sm" c="dimmed" lh={1.6}>
                            {feature.description}
                          </Text>
                        </div>
                      </Stack>
                    </Card>
                  </motion.div>
                </Grid.Col>
              ))}
            </Grid>
          </Container>
          <br />
          <br />
        </section>

        {/* How it Works Section */}
        <section className="how-it-works-section">
          <Container size="xl">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
              className="section-header"
            >
              <Text
                ta="center"
                size="2.5rem"
                fw={700}
                className="section-title"
              >
                {t("home.howItWorks.title", "How It Works")}
              </Text>
              <Text
                ta="center"
                size="lg"
                c="dimmed"
                mt="md"
                className="section-subtitle"
              >
                {t(
                  "home.howItWorks.subtitle",
                  "A simple process to get you learning live, fast."
                )}
              </Text>
            </motion.div>
            <Grid gutter={40} mt={60} align="center" justify="center">
              {[
                {
                  icon: <IconUser size={38} color={theme.colors.violet[5]} />,
                  title: t(
                    "home.howItWorks.step1",
                    "Sign Up & Purchase a Plan"
                  ),
                  description: t(
                    "home.howItWorks.step1Desc",
                    "Create your account and choose a plan that fits your goals."
                  ),
                },
                {
                  icon: <IconBook size={38} color={theme.colors.violet[5]} />,
                  title: t("home.howItWorks.step2", "Access Live Courses"),
                  description: t(
                    "home.howItWorks.step2Desc",
                    "Unlock a variety of live, interactive courses and join real-time lessons."
                  ),
                },
                {
                  icon: <IconSchool size={38} color={theme.colors.violet[5]} />,
                  title: t("home.howItWorks.step3", "Connect with Instructors"),
                  description: t(
                    "home.howItWorks.step3Desc",
                    "Get direct access to your instructors for questions, feedback, and mentorship."
                  ),
                },
              ].map((step, idx) => (
                <Grid.Col key={step.title} span={{ base: 12, sm: 6, md: 4 }}>
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <Card
                      className="how-it-works-card"
                      radius="lg"
                      shadow="md"
                      withBorder
                    >
                      <div className="how-it-works-step">{idx + 1}</div>
                      <Stack gap="md" align="center" ta="center">
                        <div className="how-it-works-icon">{step.icon}</div>
                        <Text size="lg" fw={700} c="white">
                          {step.title}
                        </Text>
                        <Text size="sm" c="gray.2">
                          {step.description}
                        </Text>
                      </Stack>
                    </Card>
                  </motion.div>
                </Grid.Col>
              ))}
            </Grid>
          </Container>
        </section>

        {/* Testimonials Section */}
        <section id="testimonials" className="testimonials-section">
          <Container size="xl">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
              className="section-header"
            >
              <Text
                ta="center"
                size="2.5rem"
                fw={700}
                className="section-title"
              >
                {t("home.testimonials.title", "What Our Students Say")}
              </Text>
              <Text
                ta="center"
                size="lg"
                c="dimmed"
                mt="md"
                className="section-subtitle"
              >
                {t(
                  "home.testimonials.subtitle",
                  "Real stories from real students."
                )}
              </Text>
            </motion.div>
            <Grid gutter={32} mt={60}>
              {testimonials.map((testimonial, idx) => {
                const isLong = testimonial.text.length > 180;
                const isExpanded = testimonialExpanded === idx;
                return (
                  <Grid.Col
                    key={testimonial.name}
                    span={{ base: 12, sm: 6, md: 4 }}
                  >
                    <motion.div
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: idx * 0.1 }}
                      viewport={{ once: true }}
                    >
                      <Card
                        className={`testimonial-card-dark${
                          isExpanded ? " expanded" : ""
                        }`}
                        radius="lg"
                        shadow="md"
                        withBorder
                      >
                        <Stack gap="md" align="center" ta="center">
                          <Avatar
                            src={testimonial.avatar}
                            size={70}
                            radius="xl"
                          />
                          <Text size="lg" fw={700} mt="sm" c="white">
                            {testimonial.name}
                          </Text>
                          <Text size="sm" c="dimmed">
                            {testimonial.role}
                          </Text>
                          <Group gap={2} mt={4}>
                            {[...Array(testimonial.rating)].map((_, i) => (
                              <svg
                                key={i}
                                width="18"
                                height="18"
                                viewBox="0 0 24 24"
                                fill="#facc15"
                                stroke="none"
                                xmlns="http://www.w3.org/2000/svg"
                              >
                                <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                              </svg>
                            ))}
                          </Group>
                          <Text
                            size="md"
                            mt="md"
                            c="gray.2"
                            className="testimonial-text"
                            style={
                              isExpanded
                                ? {
                                    WebkitLineClamp: "unset",
                                    maxHeight: "none",
                                    minHeight: 0,
                                  }
                                : {}
                            }
                          >
                            {testimonial.text}
                          </Text>
                          {isLong && (
                            <Button
                              variant="subtle"
                              size="xs"
                              mt={-8}
                              onClick={() =>
                                setTestimonialExpanded(isExpanded ? null : idx)
                              }
                              style={{ color: "#a78bfa" }}
                            >
                              {isExpanded
                                ? t("common.showLess", "Show Less")
                                : t("common.readMore", "Read More")}
                            </Button>
                          )}
                        </Stack>
                      </Card>
                    </motion.div>
                  </Grid.Col>
                );
              })}
            </Grid>
          </Container>
        </section>

        {/* Teacher Profiles Section */}
        <section id="teachers" className="teachers-section">
          <Container size="xl">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
              className="section-header"
            >
              <Text
                ta="center"
                size="2.5rem"
                fw={700}
                className="section-title"
              >
                {t("home.teachers.title", "Meet Our Community")}
              </Text>
              <Text
                ta="center"
                size="lg"
                c="dimmed"
                mt="md"
                className="section-subtitle"
              >
                {t(
                  "home.teachers.subtitle",
                  "Learn from the best minds—and join our top students."
                )}
              </Text>
            </motion.div>
            <Grid gutter={32} mt={60}>
              {profiles.map((profile, idx) => {
                const isLong = profile.description.length > 180;
                const isExpanded = expanded === idx;
                return (
                  <Grid.Col
                    key={profile.name}
                    span={{ base: 12, sm: 6, lg: 3 }}
                  >
                    <motion.div
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: idx * 0.1 }}
                      viewport={{ once: true }}
                    >
                      <Card
                        className={`teacher-card-dark${
                          isExpanded ? " expanded" : ""
                        }`}
                        radius="lg"
                        shadow="md"
                        withBorder
                      >
                        <Stack gap="md" align="center" ta="center">
                          <Avatar src={profile.avatar} size={80} radius="xl" />
                          <Text size="lg" fw={700} mt="sm" c="white">
                            {profile.name}
                          </Text>
                          <Text size="sm" c="dimmed" fw={600}>
                            {profile.title}
                          </Text>
                          <Text
                            size="sm"
                            c="gray.2"
                            className="teacher-description"
                            style={
                              isExpanded
                                ? {
                                    WebkitLineClamp: "unset",
                                    maxHeight: "none",
                                    minHeight: 0,
                                  }
                                : {}
                            }
                          >
                            {profile.description}
                          </Text>
                          {isLong && (
                            <Button
                              variant="subtle"
                              size="xs"
                              mt={-8}
                              onClick={() =>
                                setExpanded(isExpanded ? null : idx)
                              }
                              style={{ color: "#a78bfa" }}
                            >
                              {isExpanded
                                ? t("common.showLess", "Show Less")
                                : t("common.readMore", "Read More")}
                            </Button>
                          )}
                        </Stack>
                      </Card>
                    </motion.div>
                  </Grid.Col>
                );
              })}
            </Grid>
          </Container>
        </section>

        {/* Courses Section */}
        <section id="courses" className="courses-s"></section>

        {/* Footer */}
        <footer className="footer-section">
          <Container size="xl">
            <Group
              justify="space-between"
              align="center"
              className="footer-main"
            >
              <Group gap="md" align="center">
                <img
                  src={LogoSmall}
                  alt="Emril Academy Logo"
                  className="footer-logo"
                />
                <Text fw={700} size="xl" className="footer-title">
                  Emril Academy
                </Text>
              </Group>
              <Group gap="xl" className="footer-links">
                <Text component="a" href="#home" className="footer-link">
                  Home
                </Text>
                <Text component="a" href="#courses" className="footer-link">
                  Courses
                </Text>
                <Text component="a" href="#about" className="footer-link">
                  About
                </Text>
                <Text
                  component="a"
                  href="#testimonials"
                  className="footer-link"
                >
                  Testimonials
                </Text>
                <Text component="a" href="#contact" className="footer-link">
                  Contact
                </Text>
              </Group>
            </Group>
            <Group justify="center" mt="lg">
              <Text size="sm" c="dimmed" className="footer-copyright">
                © {new Date().getFullYear()} Emril Academy. All rights reserved.
              </Text>
            </Group>
          </Container>
        </footer>
      </div>
    </>
  );
};

export default Home3;
