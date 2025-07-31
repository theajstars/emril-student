import React, { useState, useEffect } from "react";
import {
  Container,
  Text,
  Card,
  Group,
  Badge,
  Button,
  Stack,
  Grid,
  Avatar,
  ActionIcon,
  Modal,
  Image,
  Divider,
  Paper,
  Tooltip,
  ThemeIcon,
  Progress,
  Select,
} from "@mantine/core";
import {
  IconCalendar,
  IconClock,
  IconMapPin,
  IconUsers,
  IconTicket,
  IconHeart,
  IconShare,
  IconArrowLeft,
  IconChevronRight,
  IconVideo,
  IconMicrophone,
  IconCertificate,
  IconStar,
  IconCheck,
  IconBrain,
  IconCode,
  IconPalette,
  IconRocket,
  IconTrendingUp,
  IconBook,
  IconHeadphones,
  IconWorld,
  IconChevronDown,
} from "@tabler/icons-react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import dayjs from "dayjs";
import "./styles.scss";
import { DefaultErrorNotification } from "../../Lib/methods";

interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  type:
    | "workshop"
    | "seminar"
    | "conference"
    | "webinar"
    | "masterclass"
    | "bootcamp";
  capacity: number;
  registered: number;
  price: number;
  featured: boolean;
  image: string;
  organizer: {
    name: string;
    avatar: string;
    title: string;
  };
  tags: string[];
  difficulty: "beginner" | "intermediate" | "advanced";
  duration: string;
  language: string;
  certificationOffered: boolean;
}

const Events: React.FC = () => {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [filter, setFilter] = useState<string>("all");
  const [likedEvents, setLikedEvents] = useState<Set<string>>(new Set());

  const events: Event[] = [
    {
      id: "1",
      title: "AI-Powered Learning: Future of Education",
      description:
        "Discover how artificial intelligence is revolutionizing online education. Learn about adaptive learning systems, personalized content delivery, and AI-driven assessments that are transforming how students learn.",
      date: "2024-03-15",
      time: "14:00",
      location: "Virtual Event",
      type: "webinar",
      capacity: 500,
      registered: 342,
      price: 0,
      featured: true,
      image:
        "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=400&fit=crop&crop=center",
      organizer: {
        name: "Dr. Sarah Chen",
        avatar:
          "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
        title: "AI Education Research Director",
      },
      tags: ["AI", "Machine Learning", "EdTech", "Innovation"],
      difficulty: "intermediate",
      duration: "2 hours",
      language: "English",
      certificationOffered: true,
    },
    {
      id: "2",
      title: "Full-Stack Web Development Bootcamp",
      description:
        "Intensive 3-day bootcamp covering React, Node.js, MongoDB, and deployment strategies. Build real-world projects and get hands-on experience with modern web development tools and frameworks.",
      date: "2024-03-22",
      time: "09:00",
      location: "San Francisco Tech Hub",
      type: "bootcamp",
      capacity: 50,
      registered: 47,
      price: 299,
      featured: true,
      image:
        "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=800&h=400&fit=crop&crop=center",
      organizer: {
        name: "Marcus Rodriguez",
        avatar:
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
        title: "Senior Full-Stack Developer",
      },
      tags: ["React", "Node.js", "MongoDB", "JavaScript", "Career"],
      difficulty: "beginner",
      duration: "3 days",
      language: "English",
      certificationOffered: true,
    },
    {
      id: "3",
      title: "UX/UI Design Masterclass: From Zero to Hero",
      description:
        "Master the fundamentals of user experience and interface design. Learn design thinking, prototyping, user research, and create a portfolio project using industry-standard tools like Figma.",
      date: "2024-03-28",
      time: "16:00",
      location: "Virtual Event",
      type: "masterclass",
      capacity: 200,
      registered: 156,
      price: 149,
      featured: false,
      image:
        "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=800&h=400&fit=crop&crop=center",
      organizer: {
        name: "Elena Kowalski",
        avatar:
          "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
        title: "Lead UX Designer at TechCorp",
      },
      tags: ["UX", "UI", "Design", "Figma", "Portfolio"],
      difficulty: "beginner",
      duration: "4 hours",
      language: "English",
      certificationOffered: true,
    },
    {
      id: "4",
      title: "Data Science & Analytics Workshop",
      description:
        "Deep dive into data science fundamentals using Python, pandas, and machine learning. Analyze real datasets and build predictive models. Perfect for aspiring data scientists and analysts.",
      date: "2024-04-05",
      time: "10:00",
      location: "New York Data Center",
      type: "workshop",
      capacity: 75,
      registered: 62,
      price: 199,
      featured: true,
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=400&fit=crop&crop=center",
      organizer: {
        name: "Dr. Raj Patel",
        avatar:
          "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
        title: "Senior Data Scientist",
      },
      tags: ["Python", "Data Science", "Machine Learning", "Analytics"],
      difficulty: "intermediate",
      duration: "6 hours",
      language: "English",
      certificationOffered: true,
    },
    {
      id: "5",
      title: "Cybersecurity Fundamentals Conference",
      description:
        "Stay ahead of cyber threats with this comprehensive conference covering network security, ethical hacking, incident response, and compliance frameworks. Network with security professionals.",
      date: "2024-04-12",
      time: "09:00",
      location: "Austin Convention Center",
      type: "conference",
      capacity: 300,
      registered: 278,
      price: 399,
      featured: false,
      image:
        "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&h=400&fit=crop&crop=center",
      organizer: {
        name: "James Thompson",
        avatar:
          "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop&crop=face",
        title: "Cybersecurity Consultant",
      },
      tags: ["Security", "Hacking", "Network", "Compliance"],
      difficulty: "advanced",
      duration: "2 days",
      language: "English",
      certificationOffered: true,
    },
    {
      id: "6",
      title: "Digital Marketing & Growth Strategies",
      description:
        "Learn modern digital marketing techniques including SEO, social media marketing, content strategy, and conversion optimization. Hands-on exercises with real campaign data.",
      date: "2024-04-18",
      time: "13:00",
      location: "Virtual Event",
      type: "seminar",
      capacity: 150,
      registered: 89,
      price: 99,
      featured: false,
      image:
        "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=800&h=400&fit=crop&crop=center",
      organizer: {
        name: "Lisa Zhang",
        avatar:
          "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150&h=150&fit=crop&crop=face",
        title: "Digital Marketing Director",
      },
      tags: ["Marketing", "SEO", "Social Media", "Growth"],
      difficulty: "beginner",
      duration: "3 hours",
      language: "English",
      certificationOffered: false,
    },
  ];

  const languages = [
    { value: "en", label: "English", flag: "🇬🇧" },
    { value: "fr", label: "Français", flag: "🇫🇷" },
    { value: "pt", label: "Português", flag: "🇵🇹" },
    { value: "de", label: "Deutsch", flag: "🇩🇪" },
  ];

  const currentLanguage =
    languages.find((lang) => lang.value === i18n.language) || languages[0];

  const changeLanguage = (langCode: string) => {
    i18n.changeLanguage(langCode);
  };

  const filteredEvents = events.filter((event) => {
    if (filter === "all") return true;
    if (filter === "free") return event.price === 0;
    if (filter === "featured") return event.featured;
    return event.type === filter;
  });

  const toggleLike = (eventId: string) => {
    const newLikedEvents = new Set(likedEvents);
    if (newLikedEvents.has(eventId)) {
      newLikedEvents.delete(eventId);
    } else {
      newLikedEvents.add(eventId);
    }
    setLikedEvents(newLikedEvents);
  };

  const shareEvent = async (event: Event) => {
    const shareData = {
      title: event.title,
      text: event.description,
      url: window.location.href,
    };

    if (navigator.share && navigator.canShare(shareData)) {
      try {
        await navigator.share(shareData);
      } catch (err) {}
    } else {
      // Fallback to clipboard
      try {
        await navigator.clipboard.writeText(
          `${event.title} - ${window.location.href}`
        );
        // You could add a toast notification here
      } catch (err) {
        DefaultErrorNotification("Could not copy to clipboard");
      }
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "webinar":
        return <IconVideo size={16} />;
      case "workshop":
        return <IconBrain size={16} />;
      case "conference":
        return <IconMicrophone size={16} />;
      case "masterclass":
        return <IconStar size={16} />;
      case "bootcamp":
        return <IconRocket size={16} />;
      case "seminar":
        return <IconBook size={16} />;
      default:
        return <IconCalendar size={16} />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "webinar":
        return "blue";
      case "workshop":
        return "green";
      case "conference":
        return "purple";
      case "masterclass":
        return "orange";
      case "bootcamp":
        return "red";
      case "seminar":
        return "teal";
      default:
        return "gray";
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "beginner":
        return "green";
      case "intermediate":
        return "yellow";
      case "advanced":
        return "red";
      default:
        return "gray";
    }
  };

  return (
    <div className="events-page">
      {/* Hero Section */}
      <div className="events-hero">
        <div className="events-hero-bg" />
        <div className="events-hero-particles">
          {[...Array(20)].map((_, i) => (
            <div key={i} className={`particle particle-${i + 1}`} />
          ))}
        </div>
        <Container size="xl" className="events-hero-content">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Group justify="space-between" align="center" mb="xl">
              <Button
                variant="subtle"
                leftSection={<IconArrowLeft size={16} />}
                onClick={() => navigate("/")}
                className="back-button"
              >
                {t("events.backToHome")}
              </Button>

              {/* Language Switcher */}
              <Select
                value={i18n.language}
                onChange={(value) => value && changeLanguage(value)}
                data={languages.map((lang) => ({
                  value: lang.value,
                  label: `${lang.flag} ${lang.label}`,
                }))}
                className="language-selector"
                size="xs"
                w={160}
                rightSection={<IconChevronDown size={12} />}
                styles={{
                  input: {
                    padding: "0 8px",
                    fontSize: "0.8rem",
                    height: "26px",
                    borderRadius: "8px",
                  },
                  dropdown: {
                    padding: "4px",
                  },
                  option: {
                    fontSize: "0.8rem",
                    padding: "4px 8px",
                  },
                }}
              />
            </Group>

            <Text className="events-hero-title" mb="md">
              {t("events.title")}
            </Text>
            <Text className="events-hero-subtitle" mb="xl">
              {t("events.subtitle")}
            </Text>
            <Group gap="md" className="hero-stats">
              <div className="stat-item">
                <Text size="xl" fw={700} c="violet">
                  {events.length}+
                </Text>
                <Text size="sm" c="dimmed">
                  {t("events.upcomingEvents")}
                </Text>
              </div>
              <div className="stat-item">
                <Text size="xl" fw={700} c="violet">
                  1.2K+
                </Text>
                <Text size="sm" c="dimmed">
                  {t("events.attendees")}
                </Text>
              </div>
              <div className="stat-item">
                <Text size="xl" fw={700} c="violet">
                  95%
                </Text>
                <Text size="sm" c="dimmed">
                  {t("events.satisfaction")}
                </Text>
              </div>
            </Group>
          </motion.div>
        </Container>
      </div>

      {/* Events Section */}
      <Container size="xl" mt="xl" mb="xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <Text className="section-title" ta="center" mb="md">
            {t("events.browseEvents")}
          </Text>
          <Text ta="center" c="dimmed" mb="xl" size="lg">
            {t("events.browseSubtitle")}
          </Text>

          {/* Filter Buttons */}
          <Group justify="center" mb="xl">
            <Button.Group>
              {[
                "all",
                "webinar",
                "workshop",
                "conference",
                "masterclass",
                "bootcamp",
                "featured",
                "free",
              ].map((filterType) => (
                <Button
                  key={filterType}
                  variant={filter === filterType ? "filled" : "outline"}
                  color="violet"
                  onClick={() => setFilter(filterType)}
                  leftSection={
                    filterType !== "all" &&
                    filterType !== "featured" &&
                    filterType !== "free"
                      ? getTypeIcon(filterType)
                      : undefined
                  }
                  className="filter-button"
                >
                  {t(`events.filters.${filterType}`)}
                </Button>
              ))}
            </Button.Group>
          </Group>

          {/* Events Grid */}
          <Grid gutter="xl">
            <AnimatePresence>
              {filteredEvents.map((event, index) => (
                <Grid.Col key={event.id} span={{ base: 12, md: 6, lg: 4 }}>
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    whileHover={{ y: -8 }}
                    className="event-card-container"
                  >
                    <Card
                      className={`event-card ${
                        event.featured ? "featured" : ""
                      }`}
                      radius="xl"
                      p="lg"
                    >
                      {event.featured && (
                        <Badge
                          className="featured-badge"
                          variant="gradient"
                          gradient={{ from: "orange", to: "red" }}
                        >
                          {t("events.featured")}
                        </Badge>
                      )}

                      <div className="event-image-container">
                        <Image
                          src={event.image}
                          height={200}
                          radius="lg"
                          className="event-image"
                        />
                        <div className="event-overlay">
                          <Group gap="xs">
                            <ActionIcon
                              variant="subtle"
                              color={
                                likedEvents.has(event.id) ? "red" : "white"
                              }
                              radius="xl"
                              onClick={() => toggleLike(event.id)}
                              className="overlay-action"
                            >
                              <IconHeart
                                size={18}
                                fill={
                                  likedEvents.has(event.id)
                                    ? "currentColor"
                                    : "none"
                                }
                              />
                            </ActionIcon>
                            <ActionIcon
                              variant="subtle"
                              color="white"
                              radius="xl"
                              onClick={() => shareEvent(event)}
                              className="overlay-action"
                            >
                              <IconShare size={18} />
                            </ActionIcon>
                          </Group>
                        </div>
                      </div>

                      <Stack gap="md" mt="md">
                        <Group justify="space-between" align="flex-start">
                          <div style={{ flex: 1 }}>
                            <Group gap="xs" mb="xs">
                              <Badge
                                color={getTypeColor(event.type)}
                                variant="light"
                                leftSection={getTypeIcon(event.type)}
                                size="sm"
                              >
                                {t(`events.types.${event.type}`)}
                              </Badge>
                              <Badge
                                color={getDifficultyColor(event.difficulty)}
                                variant="light"
                                size="sm"
                              >
                                {t(`events.difficulty.${event.difficulty}`)}
                              </Badge>
                              {event.certificationOffered && (
                                <Badge variant="light" color="yellow" size="sm">
                                  <IconCertificate
                                    size={12}
                                    style={{ marginRight: 4 }}
                                  />
                                  {t("events.certification")}
                                </Badge>
                              )}
                            </Group>
                            <Text
                              size="lg"
                              fw={700}
                              className="event-title"
                              mb="xs"
                            >
                              {event.title}
                            </Text>
                            <Text
                              size="sm"
                              c="dimmed"
                              lineClamp={2}
                              className="event-description"
                            >
                              {event.description}
                            </Text>
                          </div>
                        </Group>

                        <Group gap="md" wrap="wrap">
                          <Group gap="xs">
                            <IconCalendar
                              size={16}
                              color="var(--mantine-color-violet-6)"
                            />
                            <Text size="sm" fw={500}>
                              {dayjs(event.date).format("MMM DD, YYYY")}
                            </Text>
                          </Group>
                          <Group gap="xs">
                            <IconClock
                              size={16}
                              color="var(--mantine-color-violet-6)"
                            />
                            <Text size="sm" fw={500}>
                              {event.time}
                            </Text>
                          </Group>
                          <Group gap="xs">
                            <IconMapPin
                              size={16}
                              color="var(--mantine-color-violet-6)"
                            />
                            <Text size="sm" fw={500}>
                              {event.location}
                            </Text>
                          </Group>
                        </Group>

                        <Group gap="xs" wrap="wrap">
                          {event.tags.slice(0, 3).map((tag) => (
                            <Badge
                              key={tag}
                              variant="outline"
                              color="violet"
                              size="xs"
                            >
                              {tag}
                            </Badge>
                          ))}
                          {event.tags.length > 3 && (
                            <Badge variant="outline" color="gray" size="xs">
                              +{event.tags.length - 3}
                            </Badge>
                          )}
                        </Group>

                        <Progress
                          value={(event.registered / event.capacity) * 100}
                          color="violet"
                          size="sm"
                          radius="xl"
                          className="registration-progress"
                        />
                        <Text size="xs" ta="center" mt="xs" c="dimmed">
                          {event.registered}/{event.capacity}{" "}
                          {t("events.registered")}
                        </Text>

                        <Divider />

                        <Group justify="space-between" align="center">
                          <div>
                            <Text size="lg" fw={700} c="violet">
                              {event.price === 0
                                ? t("events.free")
                                : `$${event.price}`}
                            </Text>
                            <Text size="xs" c="dimmed">
                              {event.duration}
                            </Text>
                          </div>
                          <Button
                            variant="gradient"
                            gradient={{ from: "violet", to: "blue" }}
                            radius="xl"
                            rightSection={<IconChevronRight size={16} />}
                            onClick={() => setSelectedEvent(event)}
                            className="register-button"
                          >
                            {t("events.viewDetails")}
                          </Button>
                        </Group>
                      </Stack>
                    </Card>
                  </motion.div>
                </Grid.Col>
              ))}
            </AnimatePresence>
          </Grid>
        </motion.div>
      </Container>

      {/* Event Detail Modal */}
      <Modal
        opened={!!selectedEvent}
        onClose={() => setSelectedEvent(null)}
        size="lg"
        radius="xl"
        centered
        overlayProps={{ backgroundOpacity: 0.55, blur: 3 }}
        className="event-modal"
      >
        {selectedEvent && (
          <div className="event-modal-content">
            <Stack gap="lg">
              <Image
                src={selectedEvent.image}
                height={250}
                radius="lg"
                className="modal-image"
              />

              <Group justify="space-between" align="start">
                <div style={{ flex: 1 }}>
                  <Group gap="xs" mb="xs">
                    <Badge
                      color={getTypeColor(selectedEvent.type)}
                      variant="light"
                      leftSection={getTypeIcon(selectedEvent.type)}
                    >
                      {t(`events.types.${selectedEvent.type}`)}
                    </Badge>
                    <Badge
                      color={getDifficultyColor(selectedEvent.difficulty)}
                      variant="light"
                    >
                      {t(`events.difficulty.${selectedEvent.difficulty}`)}
                    </Badge>
                    {selectedEvent.certificationOffered && (
                      <Badge variant="light" color="yellow">
                        <IconCertificate size={12} style={{ marginRight: 4 }} />
                        {t("events.certification")}
                      </Badge>
                    )}
                  </Group>
                  <Text size="xl" fw={700} mb="xs">
                    {selectedEvent.title}
                  </Text>
                  <Text c="dimmed" mb="md">
                    {selectedEvent.description}
                  </Text>
                </div>
              </Group>

              <Grid gutter="xl">
                <Grid.Col span={6}>
                  <Group gap="xs">
                    <IconCalendar
                      size={20}
                      color="var(--mantine-color-violet-6)"
                    />
                    <div>
                      <Text fw={600}>
                        {dayjs(selectedEvent.date).format("MMMM DD, YYYY")}
                      </Text>
                      <Text size="sm" c="dimmed">
                        {t("events.date")}
                      </Text>
                    </div>
                  </Group>
                </Grid.Col>
                <Grid.Col span={6}>
                  <Group gap="xs">
                    <IconClock
                      size={20}
                      color="var(--mantine-color-violet-6)"
                    />
                    <div>
                      <Text fw={600}>{selectedEvent.time}</Text>
                      <Text size="sm" c="dimmed">
                        {t("events.time")}
                      </Text>
                    </div>
                  </Group>
                </Grid.Col>
                <Grid.Col span={6}>
                  <Group gap="xs">
                    <IconMapPin
                      size={20}
                      color="var(--mantine-color-violet-6)"
                    />
                    <div>
                      <Text fw={600}>{selectedEvent.location}</Text>
                      <Text size="sm" c="dimmed">
                        {t("events.location")}
                      </Text>
                    </div>
                  </Group>
                </Grid.Col>
                <Grid.Col span={6}>
                  <Group gap="xs">
                    <IconTicket
                      size={20}
                      color="var(--mantine-color-violet-6)"
                    />
                    <div>
                      <Text fw={600}>
                        {selectedEvent.price === 0
                          ? t("events.free")
                          : `$${selectedEvent.price}`}
                      </Text>
                      <Text size="sm" c="dimmed">
                        {t("events.price")}
                      </Text>
                    </div>
                  </Group>
                </Grid.Col>
              </Grid>

              <Divider />

              <div>
                <Text size="lg" fw={700} mb="md">
                  {t("events.organizer")}
                </Text>
                <Group gap="md">
                  <Avatar
                    src={selectedEvent.organizer.avatar}
                    size={60}
                    radius="xl"
                  />
                  <div>
                    <Text fw={600}>{selectedEvent.organizer.name}</Text>
                    <Text size="sm" c="dimmed">
                      {selectedEvent.organizer.title}
                    </Text>
                  </div>
                </Group>
              </div>

              <div>
                <Text size="lg" fw={700} mb="md">
                  {t("events.tags")}
                </Text>
                <Group gap="xs">
                  {selectedEvent.tags.map((tag) => (
                    <Badge key={tag} variant="light" color="violet">
                      {tag}
                    </Badge>
                  ))}
                </Group>
              </div>

              <div>
                <Text size="lg" fw={700} mb="sm">
                  {t("events.registration")}
                </Text>
                <Progress
                  value={
                    (selectedEvent.registered / selectedEvent.capacity) * 100
                  }
                  color="violet"
                  size="lg"
                  radius="xl"
                />
                <Text size="sm" ta="center" mt="xs" c="dimmed">
                  {selectedEvent.registered}/{selectedEvent.capacity}{" "}
                  {t("events.registered")}
                </Text>
              </div>

              <Button
                variant="gradient"
                gradient={{ from: "violet", to: "blue" }}
                size="lg"
                radius="xl"
                rightSection={<IconRocket size={20} />}
                fullWidth
                className="modal-register-button"
              >
                {t("events.registerNow")}
              </Button>
            </Stack>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default Events;
