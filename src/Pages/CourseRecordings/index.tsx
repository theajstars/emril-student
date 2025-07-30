import React, { useState, useMemo } from "react";
import {
  Container,
  Title,
  Text,
  Card,
  Group,
  Badge,
  Stack,
  Button,
  Grid,
  Avatar,
  Divider,
  Alert,
  TextInput,
  Select,
  Modal,
  ActionIcon,
  Paper,
} from "@mantine/core";
import {
  IconSearch,
  IconBook,
  IconClock,
  IconCalendar,
  IconCheck,
  IconVideo,
  IconFilter,
  IconDownload,
  IconPlayerPlay,
  IconArrowLeft,
  IconUserCircle,
  IconX,
  IconUsers,
  IconStar,
  IconFileText,
  IconMessageCircle,
} from "@tabler/icons-react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { useNavigate, useParams } from "react-router-dom";
import dayjs from "dayjs";

import { usePerformRequest } from "../../Lib/usePerformRequest";
import { Endpoints } from "../../Lib/endpoints";
import { PaginatedResponse, NonPaginatedResponse } from "../../Lib/responses";
import { CourseProps, LessonProps, TeacherProfileProps } from "../../Lib/types";
import { Colors } from "../../Lib/data";
import { getEllipsisFromString } from "../../Lib/methods";

import "./styles.scss";

const CourseRecordings: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { courseID } = useParams();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<string>("all");
  const [selectedRecording, setSelectedRecording] =
    useState<LessonProps | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Fetch course details
  const { data: course, isLoading: isLoadingCourse } = usePerformRequest<
    NonPaginatedResponse<CourseProps>
  >({
    method: Endpoints.GetSingleCourseDetails(courseID as string).method,
    route: Endpoints.GetSingleCourseDetails(courseID as string).route,
  });

  // Fetch teacher details
  const { data: teacher, isLoading: isLoadingTeacher } = usePerformRequest<
    NonPaginatedResponse<TeacherProfileProps>
  >({
    method: Endpoints.GetSingleTeacherProfile(course?.data?.teacherID as string)
      .method,
    route: Endpoints.GetSingleTeacherProfile(course?.data?.teacherID as string)
      .route,
  });

  // Fetch lessons for this course
  const { data: lessons, isLoading: isLoadingLessons } = usePerformRequest<
    PaginatedResponse<LessonProps[]>
  >({
    method: Endpoints.GetLessonsUnderCourse(courseID as string, 1, 100).method,
    route: Endpoints.GetLessonsUnderCourse(courseID as string, 1, 100).route,
  });

  // Filter lessons based on search and status
  const filteredLessons = useMemo(() => {
    if (!lessons?.data) return [];

    let filtered = lessons.data;

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(
        (lesson) =>
          lesson.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          lesson.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by status (completed vs upcoming)
    if (selectedStatus !== "all") {
      const now = Date.now();
      if (selectedStatus === "completed") {
        filtered = filtered.filter((lesson) => lesson.initialRunTime < now);
      } else if (selectedStatus === "upcoming") {
        filtered = filtered.filter((lesson) => lesson.initialRunTime > now);
      }
    }

    // Sort by date (most recent first)
    return filtered.sort((a, b) => b.initialRunTime - a.initialRunTime);
  }, [lessons, searchQuery, selectedStatus]);

  const formatDate = (timestamp: number) => {
    return dayjs(timestamp).format("MMM D, YYYY h:mm A");
  };

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
  };

  const isLessonCompleted = (lesson: LessonProps) => {
    const now = Date.now();
    return lesson.initialRunTime < now;
  };

  const openRecordingModal = (lesson: LessonProps) => {
    setSelectedRecording(lesson);
    setIsModalOpen(true);
  };

  const closeRecordingModal = () => {
    setSelectedRecording(null);
    setIsModalOpen(false);
  };

  if (isLoadingCourse || isLoadingLessons) {
    return (
      <Container size="lg" py="xl">
        <div style={{ textAlign: "center", padding: "60px 0" }}>
          <div className="loading-spinner" />
          <Text mt="md" c="dimmed">
            Loading recordings...
          </Text>
        </div>
      </Container>
    );
  }

  if (!course?.data) {
    return (
      <Container size="lg" py="xl">
        <Alert
          icon={<IconBook size={20} />}
          title="Course Not Found"
          color="red"
          variant="light"
        >
          <Text>The course you're looking for doesn't exist.</Text>
        </Alert>
      </Container>
    );
  }

  return (
    <div className="course-recordings-container">
      <Container size="lg" py="xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Group justify="space-between" align="center" mb="xl">
            <div>
              <Button
                variant="subtle"
                leftSection={<IconArrowLeft size={16} />}
                onClick={() => navigate(`/d/course/${courseID}`)}
                mb="md"
              >
                Back to Course
              </Button>
              <Title order={1} className="page-title">
                {t("courses.courseRecordings")}
              </Title>
              <Text c="dimmed" mt={4}>
                {course.data.name}
              </Text>
            </div>
            <Badge
              size="lg"
              variant="light"
              color="blue"
              leftSection={<IconVideo size={16} />}
            >
              {filteredLessons.length} {t("courses.lessonRecordings")}
            </Badge>
          </Group>
        </motion.div>

        {/* Course Info Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <Card withBorder p="lg" radius="md" mb="xl">
            <Grid gutter="lg">
              <Grid.Col span={{ base: 12, md: 8 }}>
                <Group gap="md" align="flex-start">
                  <Avatar
                    size="lg"
                    radius="md"
                    src={course.data.thumbnail}
                    color={Colors.PurplePrimary}
                  >
                    <IconBook size={24} />
                  </Avatar>
                  <div style={{ flex: 1 }}>
                    <Title order={3} mb="xs">
                      {course.data.name}
                    </Title>
                    <Text c="dimmed" size="sm" mb="md" lineClamp={2}>
                      {getEllipsisFromString(course.data.description, 200)}
                    </Text>
                    {teacher?.data && (
                      <Group gap="sm">
                        <IconUserCircle size={16} />
                        <Text size="sm" c="dimmed">
                          Instructor: {teacher.data.name}
                        </Text>
                      </Group>
                    )}
                  </div>
                </Group>
              </Grid.Col>
              <Grid.Col span={{ base: 12, md: 4 }}>
                <Stack gap="md">
                  <div>
                    <Text size="sm" fw={500} mb="xs">
                      Course Status
                    </Text>
                    <Badge
                      color={course.data.isActive ? "green" : "red"}
                      variant="light"
                      size="lg"
                    >
                      {course.data.isActive
                        ? t("common.active")
                        : t("common.inactive")}
                    </Badge>
                  </div>
                  <div>
                    <Text size="sm" fw={500} mb="xs">
                      Total Lessons
                    </Text>
                    <Text size="lg" fw={600} c={Colors.PurplePrimary}>
                      {lessons?.data?.length || 0}
                    </Text>
                  </div>
                </Stack>
              </Grid.Col>
            </Grid>
          </Card>
        </motion.div>

        {/* Search and Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Card withBorder p="lg" radius="md" mb="xl">
            <Grid gutter="md">
              <Grid.Col span={{ base: 12, md: 6 }}>
                <TextInput
                  placeholder="Search recordings..."
                  leftSection={<IconSearch size={16} />}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </Grid.Col>
              <Grid.Col span={{ base: 12, md: 6 }}>
                <Select
                  placeholder="Filter by status"
                  leftSection={<IconFilter size={16} />}
                  value={selectedStatus}
                  onChange={(value) => setSelectedStatus(value || "all")}
                  data={[
                    { value: "all", label: "All Recordings" },
                    { value: "completed", label: "Completed" },
                    { value: "upcoming", label: "Upcoming" },
                  ]}
                />
              </Grid.Col>
            </Grid>
          </Card>
        </motion.div>

        {/* Recordings List */}
        {filteredLessons.length > 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Stack gap="md">
              {filteredLessons.map((lesson, index) => (
                <motion.div
                  key={lesson.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 * index }}
                >
                  <Card
                    withBorder
                    p="lg"
                    radius="md"
                    className="recording-card"
                    style={{ cursor: "pointer" }}
                    onClick={() => openRecordingModal(lesson)}
                  >
                    <Grid gutter="lg">
                      {/* Lesson Info */}
                      <Grid.Col span={{ base: 12, md: 8 }}>
                        <Group gap="md" align="flex-start">
                          <div className="lesson-number">
                            <div className="number-circle">
                              <Text c="white" fw={500} size="sm">
                                {index + 1}
                              </Text>
                            </div>
                          </div>
                          <div style={{ flex: 1 }}>
                            <Title order={4} mb="xs">
                              {lesson.title}
                            </Title>
                            <Text c="dimmed" size="sm" mb="md" lineClamp={2}>
                              {lesson.description}
                            </Text>
                            <Group gap="lg">
                              <Group gap={4}>
                                <IconCalendar size={14} />
                                <Text size="sm" c="dimmed">
                                  {formatDate(lesson.initialRunTime)}
                                </Text>
                              </Group>
                              {lesson.runTimes &&
                                lesson.runTimes.length > 0 && (
                                  <Group gap={4}>
                                    <IconClock size={14} />
                                    <Text size="sm" c="dimmed">
                                      {formatDuration(
                                        Math.round(lesson.runTimes[0] / 60)
                                      )}
                                    </Text>
                                  </Group>
                                )}
                            </Group>
                          </div>
                        </Group>
                      </Grid.Col>

                      {/* Actions */}
                      <Grid.Col span={{ base: 12, md: 4 }}>
                        <Stack gap="md">
                          <Badge
                            color={isLessonCompleted(lesson) ? "green" : "blue"}
                            variant="light"
                            size="lg"
                          >
                            {isLessonCompleted(lesson)
                              ? "Completed"
                              : "Upcoming"}
                          </Badge>

                          <Group gap="sm">
                            <Button
                              variant="light"
                              color={Colors.PurplePrimary}
                              leftSection={<IconPlayerPlay size={16} />}
                              onClick={(e) => {
                                e.stopPropagation();
                                navigate(`/d/lesson/${lesson.id}`);
                              }}
                              fullWidth
                            >
                              {isLessonCompleted(lesson)
                                ? t("courses.playRecording")
                                : t("courses.joinLesson")}
                            </Button>
                            {isLessonCompleted(lesson) && (
                              <Button
                                variant="subtle"
                                color={Colors.GreenPrimary}
                                leftSection={<IconDownload size={16} />}
                                onClick={(e) => e.stopPropagation()}
                                fullWidth
                              >
                                {t("courses.downloadRecording")}
                              </Button>
                            )}
                          </Group>
                        </Stack>
                      </Grid.Col>
                    </Grid>
                  </Card>
                </motion.div>
              ))}
            </Stack>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Alert
              icon={<IconVideo size={20} />}
              title={t("courses.noRecordings")}
              color="blue"
              variant="light"
              className="no-recordings-alert"
            >
              <Text>
                No recordings found for this course. Check back later for new
                content!
              </Text>
            </Alert>
          </motion.div>
        )}
      </Container>

      {/* Recording Details Modal */}
      <Modal
        opened={isModalOpen}
        onClose={closeRecordingModal}
        size="xl"
        centered
        withCloseButton={false}
        styles={{
          content: {
            background: "linear-gradient(145deg, #ffffff 0%, #f8f9fa 100%)",
            borderRadius: "20px",
            boxShadow: "0 20px 60px rgba(0, 0, 0, 0.15)",
          },
          header: {
            margin: 0,
            padding: "24px 24px 0",
          },
          body: {
            padding: "24px",
          },
        }}
        transitionProps={{
          transition: "fade",
          duration: 300,
        }}
      >
        {selectedRecording && (
          <div className="recording-modal">
            {/* Modal Header */}
            <div className="modal-header">
              <div className="header-content">
                <Title order={2} className="modal-title">
                  {selectedRecording.title}
                </Title>
                <Badge
                  color={
                    isLessonCompleted(selectedRecording) ? "green" : "blue"
                  }
                  variant="light"
                  size="lg"
                  leftSection={<IconVideo size={16} />}
                >
                  {isLessonCompleted(selectedRecording)
                    ? "Completed Recording"
                    : "Upcoming Lesson"}
                </Badge>
              </div>
              <ActionIcon
                variant="light"
                color="gray"
                onClick={closeRecordingModal}
                size="lg"
                radius="xl"
              >
                <IconX size={18} />
              </ActionIcon>
            </div>

            {/* Recording Hero Section */}
            <div className="recording-hero">
              <div
                className="recording-thumbnail"
                style={{
                  backgroundImage: course?.data?.thumbnail
                    ? `url(${course.data.thumbnail})`
                    : course?.data?.images && course.data.images.length > 0
                    ? `url(${course.data.images[0]})`
                    : "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                <div className="thumbnail-overlay" />
                <div className="play-button-overlay">
                  <Button
                    size="lg"
                    radius="xl"
                    color={Colors.PurplePrimary}
                    leftSection={<IconPlayerPlay size={24} />}
                    onClick={() =>
                      navigate(`/d/lesson/${selectedRecording.id}`)
                    }
                  >
                    {isLessonCompleted(selectedRecording)
                      ? "Play Recording"
                      : "Join Lesson"}
                  </Button>
                </div>
              </div>
            </div>

            {/* Recording Details */}
            <div className="recording-details">
              <Grid gutter="lg">
                <Grid.Col span={{ base: 12, md: 8 }}>
                  <div className="details-content">
                    <Title order={3} mb="md">
                      Lesson Description
                    </Title>
                    <Text c="dimmed" size="lg" lineClamp={4} mb="lg">
                      {selectedRecording.description}
                    </Text>

                    <div className="lesson-meta">
                      <Group gap="xl">
                        <div className="meta-item">
                          <IconCalendar
                            size={20}
                            color={Colors.PurplePrimary}
                          />
                          <div>
                            <Text size="sm" c="dimmed">
                              {t("courses.recordingDate")}
                            </Text>
                            <Text fw={600}>
                              {formatDate(selectedRecording.initialRunTime)}
                            </Text>
                          </div>
                        </div>
                        {selectedRecording.runTimes &&
                          selectedRecording.runTimes.length > 0 && (
                            <div className="meta-item">
                              <IconClock
                                size={20}
                                color={Colors.PurplePrimary}
                              />
                              <div>
                                <Text size="sm" c="dimmed">
                                  {t("courses.recordingDuration")}
                                </Text>
                                <Text fw={600}>
                                  {formatDuration(
                                    Math.round(
                                      selectedRecording.runTimes[0] / 60
                                    )
                                  )}
                                </Text>
                              </div>
                            </div>
                          )}
                      </Group>
                    </div>
                  </div>
                </Grid.Col>

                <Grid.Col span={{ base: 12, md: 4 }}>
                  <Stack gap="lg">
                    {/* Course Info */}
                    <Paper withBorder p="md" radius="md">
                      <Title order={4} mb="sm">
                        Course Information
                      </Title>
                      <div className="course-info-item">
                        <IconBook size={16} />
                        <Text size="sm" fw={500}>
                          {course?.data?.name}
                        </Text>
                      </div>
                      {teacher?.data && (
                        <div className="course-info-item">
                          <IconUserCircle size={16} />
                          <Text size="sm" fw={500}>
                            {teacher.data.name}
                          </Text>
                        </div>
                      )}
                    </Paper>

                    {/* Actions */}
                    <Paper withBorder p="md" radius="md">
                      <Title order={4} mb="sm">
                        Actions
                      </Title>
                      <Stack gap="sm">
                        <Button
                          fullWidth
                          color={Colors.PurplePrimary}
                          leftSection={<IconPlayerPlay size={16} />}
                          onClick={() =>
                            navigate(`/d/lesson/${selectedRecording.id}`)
                          }
                        >
                          {isLessonCompleted(selectedRecording)
                            ? "Play Recording"
                            : "Join Lesson"}
                        </Button>
                        {isLessonCompleted(selectedRecording) && (
                          <Button
                            fullWidth
                            variant="light"
                            color={Colors.GreenPrimary}
                            leftSection={<IconDownload size={16} />}
                          >
                            Download Recording
                          </Button>
                        )}
                        <Button
                          fullWidth
                          variant="subtle"
                          leftSection={<IconFileText size={16} />}
                          onClick={() =>
                            navigate(`/d/assessments/${selectedRecording.id}`)
                          }
                        >
                          View Assessments
                        </Button>
                        <Button
                          fullWidth
                          variant="subtle"
                          leftSection={<IconDownload size={16} />}
                          onClick={() =>
                            navigate(`/d/materials/${selectedRecording.id}`)
                          }
                        >
                          Download Materials
                        </Button>
                      </Stack>
                    </Paper>
                  </Stack>
                </Grid.Col>
              </Grid>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default CourseRecordings;
