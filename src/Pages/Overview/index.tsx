import { Container } from "@mui/material";
// import { Container } from "@mantine/core";
import {
  Text,
  Card,
  Paper,
  Button,
  Grid,
  Badge,
  Group,
  Stack,
  Title,
  Box,
  Flex,
  Avatar,
  ActionIcon,
  Tooltip,
} from "@mantine/core";
import { usePerformRequest } from "../../Lib/usePerformRequest";
import { NonPaginatedResponse } from "../../Lib/responses";
import { LessonProps } from "../../Lib/types";
import { Endpoints } from "../../Lib/endpoints";
import { Calendar } from "@mantine/dates";
import {
  IconClock,
  IconCalendar,
  IconBook,
  IconArrowRight,
  IconPlayerPlay,
  IconChevronDown,
  IconChevronUp,
} from "@tabler/icons-react";
import { Link } from "react-router-dom";
import { useMemo, useState } from "react";
import "./styles.scss";
import { Colors } from "../../Lib/data";

const Overview: React.FC = () => {
  const [showAllUpcoming, setShowAllUpcoming] = useState(false);
  const [showAllPast, setShowAllPast] = useState(false);

  const { data: calendar, isLoading: isLoadingCalendar } = usePerformRequest<
    NonPaginatedResponse<LessonProps[]>
  >({
    method: Endpoints.GetLessonsForCalendar().method,
    route: Endpoints.GetLessonsForCalendar().route,
  });

  const lessons = calendar?.data || [];

  // Debug logging to understand the data structure
  console.log("Calendar data:", calendar);
  console.log("Lessons:", lessons);
  if (lessons.length > 0) {
    console.log("Sample lesson:", lessons[0]);
    console.log("Sample lesson initialRunTime:", lessons[0].initialRunTime);
    console.log("Sample lesson runTimes:", lessons[0].runTimes);
  }

  // Separate upcoming and past lessons
  const { upcomingLessons, pastLessons, lessonDates } = useMemo(() => {
    const now = Date.now(); // Using timestamp for comparison
    const upcoming: LessonProps[] = [];
    const past: LessonProps[] = [];
    const dates: Date[] = [];

    lessons.forEach((lesson) => {
      const lessonDate = new Date(lesson.initialRunTime);
      dates.push(lessonDate);

      console.log(`Processing lesson: ${lesson.title}`);
      console.log(
        `Lesson initialRunTime: ${lesson.initialRunTime} (${new Date(
          lesson.initialRunTime
        )})`
      );
      console.log(`Current time: ${now} (${new Date(now)})`);

      // Use initialRunTime to determine if lesson is upcoming
      const isUpcoming = lesson.initialRunTime > now;

      console.log(
        `Lesson "${lesson.title}" is ${isUpcoming ? "upcoming" : "past"}`
      );

      if (isUpcoming) {
        upcoming.push(lesson);
      } else {
        past.push(lesson);
      }
    });

    console.log(`Total upcoming lessons: ${upcoming.length}`);
    console.log(`Total past lessons: ${past.length}`);

    // Sort upcoming by initialRunTime (earliest first)
    upcoming.sort((a, b) => a.initialRunTime - b.initialRunTime);

    // Sort past by initialRunTime (most recent first)
    past.sort((a, b) => b.initialRunTime - a.initialRunTime);

    return { upcomingLessons: upcoming, pastLessons: past, lessonDates: dates };
  }, [lessons]);

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const renderLessonCard = (
    lesson: LessonProps,
    isUpcoming: boolean = true
  ) => (
    <Card
      key={lesson.id}
      shadow="sm"
      padding="lg"
      radius="md"
      withBorder
      className="lesson-card"
    >
      <Group justify="space-between" mb="xs">
        <Group>
          <Avatar size="sm" radius="xl" color={isUpcoming ? "blue" : "gray"}>
            <IconBook size={16} />
          </Avatar>
          <div>
            <Text fw={500} size="sm">
              {lesson.title}
            </Text>
            <Text size="xs" c="dimmed">
              Course ID: {lesson.courseID}
            </Text>
          </div>
        </Group>
        <Badge color={isUpcoming ? "blue" : "gray"} variant="light">
          {isUpcoming ? "Upcoming" : "Completed"}
        </Badge>
      </Group>

      <Group mb="md">
        <Group gap={4}>
          <IconCalendar size={14} />
          <Text size="xs" c="dimmed">
            {formatDate(lesson.initialRunTime)}
          </Text>
        </Group>
        {lesson.runTimes && lesson.runTimes.length > 0 && (
          <Group gap={4}>
            <IconClock size={14} />
            <Text size="xs" c="dimmed">
              {Math.round(lesson.runTimes[0] / 60)} min
            </Text>
          </Group>
        )}
      </Group>

      {lesson.description && (
        <Text size="sm" c="dimmed" mb="md" lineClamp={2}>
          {lesson.description}
        </Text>
      )}

      <Group justify="space-between" mt="md">
        <Button
          variant="light"
          color={isUpcoming ? "blue" : "gray"}
          size="xs"
          leftSection={
            isUpcoming ? <IconPlayerPlay size={14} /> : <IconBook size={14} />
          }
          component={Link}
          to={`/d/lesson/${lesson.id}`}
        >
          {isUpcoming ? "Join Lesson" : "Review"}
        </Button>
        <Tooltip label="View Course">
          <ActionIcon
            variant="subtle"
            color={isUpcoming ? "blue" : "gray"}
            component={Link}
            to={`/d/course/${lesson.courseID}`}
          >
            <IconArrowRight size={16} />
          </ActionIcon>
        </Tooltip>
      </Group>
    </Card>
  );

  return (
    <Container maxWidth="lg" className="overview-container">
      <div className="component-header">
        <Title order={2} mb="lg">
          My Learning Overview
        </Title>
      </div>

      <Grid>
        {/* Calendar Section */}
        <Grid.Col span={{ base: 12, md: 3.4 }}>
          <Paper shadow="sm" p="lg" radius="md" withBorder>
            <div className="flex-col align-center width-100">
              <Title order={4} mb="md" c={Colors.PurplePrimary}>
                <Group>
                  <IconCalendar size={24} />
                  Learning Calendar
                </Group>
              </Title>
              <Calendar
                size="md"
                renderDay={(date) => {
                  console.log("Da date", date);
                  const dateObj = new Date(date);
                  const hasLesson = lessonDates.some(
                    (lessonDate) =>
                      lessonDate.toDateString() === dateObj.toDateString()
                  );

                  // Count lessons on this day for different styling
                  const lessonsOnDay = lessonDates.filter(
                    (lessonDate) =>
                      lessonDate.toDateString() === dateObj.toDateString()
                  ).length;

                  return (
                    <Tooltip
                      label={
                        hasLesson
                          ? `${lessonsOnDay} lesson${
                              lessonsOnDay > 1 ? "s" : ""
                            } on this day`
                          : ""
                      }
                      disabled={!hasLesson}
                      withArrow
                      position="top"
                    >
                      <div
                        className={`calendar-day-wrapper ${
                          hasLesson ? "has-lesson" : ""
                        }`}
                        style={{
                          position: "relative",
                          width: "100%",
                          height: "100%",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          borderRadius: "6px",
                          background: hasLesson
                            ? lessonsOnDay > 1
                              ? "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
                              : "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)"
                            : "transparent",
                          transition: "all 0.2s ease",
                          boxShadow: hasLesson
                            ? "0 2px 8px rgba(99, 102, 241, 0.3)"
                            : "none",
                        }}
                      >
                        <span
                          style={{
                            position: "relative",
                            fontWeight: hasLesson ? 600 : 400,
                            color: hasLesson ? "#ffffff" : "inherit",
                            fontSize: hasLesson ? "14px" : "13px",
                          }}
                        >
                          {dateObj.getDate()}
                        </span>

                        {/* Simple lesson count indicator for multiple lessons */}
                        {lessonsOnDay > 1 && (
                          <div
                            style={{
                              position: "absolute",
                              top: "-3px",
                              right: "-3px",
                              width: "8px",
                              height: "8px",
                              background: "#ff6b6b",
                              borderRadius: "50%",
                              fontSize: "7px",
                              fontWeight: "bold",
                              color: "white",
                              border: "1px solid white",
                            }}
                          />
                        )}
                      </div>
                    </Tooltip>
                  );
                }}
              />
            </div>
          </Paper>
        </Grid.Col>

        {/* Lessons Section */}
        <Grid.Col span={{ base: 12, md: 8 }}>
          <Stack gap="lg">
            {/* Upcoming Lessons */}
            <Paper shadow="sm" p="lg" radius="md" withBorder>
              <Flex justify="space-between" align="center" mb="md">
                <Title order={3}>
                  <Group>
                    <IconClock size={24} />
                    Upcoming Lessons
                  </Group>
                </Title>
                <Badge color="blue" variant="filled">
                  {upcomingLessons.length}
                </Badge>
              </Flex>

              {upcomingLessons.length > 0 ? (
                <Stack gap="md">
                  {showAllUpcoming
                    ? upcomingLessons.map((lesson) =>
                        renderLessonCard(lesson, true)
                      )
                    : upcomingLessons
                        .slice(0, 3)
                        .map((lesson) => renderLessonCard(lesson, true))}
                  {upcomingLessons.length > 3 && (
                    <Button
                      variant="subtle"
                      fullWidth
                      onClick={() => setShowAllUpcoming(!showAllUpcoming)}
                      leftSection={
                        showAllUpcoming ? (
                          <IconChevronUp size={16} />
                        ) : (
                          <IconChevronDown size={16} />
                        )
                      }
                    >
                      {showAllUpcoming
                        ? "Show less"
                        : `View ${
                            upcomingLessons.length - 3
                          } more upcoming lessons`}
                    </Button>
                  )}
                </Stack>
              ) : (
                <Stack gap="md">
                  <Text c="dimmed" ta="center" py="xl">
                    No upcoming lessons scheduled
                  </Text>
                  {/* Debug info */}
                  <Paper p="sm" bg="gray.1" radius="md">
                    <Text size="xs" c="dimmed">
                      Debug Info: Found {lessons.length} total lessons
                      {lessons.length > 0 && (
                        <>
                          <br />
                          Sample lesson: {lessons[0]?.title}
                          <br />
                          Sample runTimes:{" "}
                          {lessons[0]?.runTimes?.join(", ") || "None"}
                          <br />
                          Sample initialRunTime:{" "}
                          {new Date(
                            lessons[0]?.initialRunTime
                          ).toLocaleString()}
                        </>
                      )}
                    </Text>
                  </Paper>
                </Stack>
              )}
            </Paper>

            {/* Recent/Past Lessons */}
            <Paper shadow="sm" p="lg" radius="md" withBorder>
              <Flex justify="space-between" align="center" mb="md">
                <Title order={3}>
                  <Group>
                    <IconBook size={24} />
                    Recent Lessons
                  </Group>
                </Title>
                <Badge color="gray" variant="filled">
                  {pastLessons.length}
                </Badge>
              </Flex>

              {pastLessons.length > 0 ? (
                <Stack gap="md">
                  {showAllPast
                    ? pastLessons.map((lesson) =>
                        renderLessonCard(lesson, false)
                      )
                    : pastLessons
                        .slice(0, 3)
                        .map((lesson) => renderLessonCard(lesson, false))}
                  {pastLessons.length > 3 && (
                    <Button
                      variant="subtle"
                      fullWidth
                      onClick={() => setShowAllPast(!showAllPast)}
                      leftSection={
                        showAllPast ? (
                          <IconChevronUp size={16} />
                        ) : (
                          <IconChevronDown size={16} />
                        )
                      }
                    >
                      {showAllPast
                        ? "Show less"
                        : `View ${
                            pastLessons.length - 3
                          } more completed lessons`}
                    </Button>
                  )}
                </Stack>
              ) : (
                <Text c="dimmed" ta="center" py="xl">
                  No completed lessons yet
                </Text>
              )}
            </Paper>
          </Stack>
        </Grid.Col>
      </Grid>
    </Container>
  );
};

export default Overview;
