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
} from "@tabler/icons-react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import dayjs from "dayjs";
import "./styles.scss";

interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  type: "workshop" | "seminar" | "conference" | "webinar";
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
}

const Events: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [filter, setFilter] = useState<string>("all");
  const [likedEvents, setLikedEvents] = useState<Set<string>>(new Set());

  return (
    <div className="events-page">
      {/* Hero Section */}
      <div className="events-hero">
        <Container size="xl" className="events-hero-content">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Button
              variant="subtle"
              leftSection={<IconArrowLeft size={16} />}
              onClick={() => navigate("/")}
              className="back-button"
              mb="xl"
            >
              Back to Home
            </Button>
            <Text className="events-hero-title" mb="md">
              Discover Amazing Events
            </Text>
            <Text className="events-hero-subtitle" mb="xl">
              Join thousands of learners and professionals at our premium tech
              events, workshops, and conferences designed to accelerate your
              career growth.
            </Text>
          </motion.div>
        </Container>
      </div>
    </div>
  );
};

export default Events;
