import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Container,
  Paper,
  Text,
  Progress,
  Button,
  Group,
  Stack,
  Radio,
  Checkbox,
  Divider,
  Alert,
  Card,
  Badge,
  ActionIcon,
  Modal,
  Box,
  rem,
  Tooltip,
  SegmentedControl,
} from "@mantine/core";
import { Grid2 as Grid } from "@mui/material";
import {
  IconAlertCircle,
  IconClock,
  IconChevronLeft,
  IconChevronRight,
  IconCheck,
  IconX,
  IconBookmark,
  IconBookmarkFilled,
  IconCircleCheck,
  IconCircle,
  IconList,
} from "@tabler/icons-react";
import { useDisclosure } from "@mantine/hooks";
import dayjs from "dayjs";

import { Colors } from "../../Lib/data";
import { Endpoints } from "../../Lib/endpoints";
import { AssessmentProps, QuestionProps } from "../../Lib/types/assessment";
import { usePerformRequest } from "../../Lib/usePerformRequest";
import { NonPaginatedResponse } from "../../Lib/responses";
import MegaLoader from "../../Components/MegaLoader";

import "./styles.scss";

const SingleAssessment: React.FC = () => {
  const { assessmentID } = useParams();
  const navigate = useNavigate();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string[]>>({});
  const [bookmarkedQuestions, setBookmarkedQuestions] = useState<Set<number>>(
    new Set()
  );
  const [timeLeft, setTimeLeft] = useState(3600); // 1 hour in seconds
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [opened, { open, close }] = useDisclosure(false);
  const [navigationView, setNavigationView] = useState<"all" | "bookmarked">(
    "all"
  );

  const {
    data: assessment,
    isLoading,
    reloadData: reloadAssessment,
  } = usePerformRequest<NonPaginatedResponse<AssessmentProps>>({
    route: Endpoints.GetSingleAssessmentDetails(assessmentID as string).route,
    method: Endpoints.GetSingleAssessmentDetails(assessmentID as string).method,
  });

  // Timer effect
  React.useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 0) {
          clearInterval(timer);
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const currentQuestion = assessment?.data?.questions[currentQuestionIndex];
  const totalQuestions = assessment?.data?.questions.length || 0;
  const progress = ((currentQuestionIndex + 1) / totalQuestions) * 100;

  const handleAnswerChange = (questionId: string, value: string | string[]) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: Array.isArray(value) ? value : [value],
    }));
  };

  const handleNext = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex((prev) => prev - 1);
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      // Submit answers logic here
      await new Promise((resolve) => setTimeout(resolve, 1000)); // Simulated API call
      navigate(`/d/assessment/${assessmentID}/results`);
    } catch (error) {
      console.error("Error submitting assessment:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const toggleBookmark = (questionIndex: number) => {
    setBookmarkedQuestions((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(questionIndex)) {
        newSet.delete(questionIndex);
      } else {
        newSet.add(questionIndex);
      }
      return newSet;
    });
  };

  const isQuestionAnswered = (questionId: string) => {
    const answer = answers[questionId];
    return answer && answer.length > 0;
  };

  const allQuestionsAnswered = assessment?.data?.questions.every((q) =>
    isQuestionAnswered(q.id)
  );

  const filteredQuestions = assessment?.data?.questions.filter(
    (_, index) => navigationView === "all" || bookmarkedQuestions.has(index)
  );

  if (isLoading) {
    return <MegaLoader />;
  }

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
  };

  return (
    <Container size="lg" className="single-assessment-container">
      <Group align="flex-start" gap="xl">
        <Box style={{ flex: 1 }}>
          <Paper
            className="assessment-header"
            p="md"
            w={450}
            radius="md"
            withBorder
          >
            <Group justify="space-between" mb="md">
              <div>
                <Text fw={700} fz={24} c={Colors.PurplePrimary}>
                  {assessment?.data?.title}
                </Text>
                <Text size="sm" c="dimmed" mt={4}>
                  {totalQuestions} Questions • {formatTime(timeLeft)} Remaining
                </Text>
              </div>
              <Badge
                size="lg"
                variant="light"
                color={assessment?.data?.isActive ? "green" : "red"}
              >
                {assessment?.data?.isActive ? "Active" : "Inactive"}
              </Badge>
            </Group>
            <Progress
              value={progress}
              size="sm"
              color={Colors.PurplePrimary}
              radius="xl"
            />
          </Paper>

          <Card className="question-card" mt="md" p="xl" radius="md" withBorder>
            <Group justify="space-between" mb="xl">
              <Group>
                <Text fw={600} fz="lg">
                  Question {currentQuestionIndex + 1} of {totalQuestions}
                </Text>
                {bookmarkedQuestions.has(currentQuestionIndex) && (
                  <IconBookmarkFilled
                    size={16}
                    color={Colors.PurplePrimary}
                    style={{ marginLeft: 8 }}
                  />
                )}
              </Group>
              <Group>
                <Tooltip
                  label={
                    bookmarkedQuestions.has(currentQuestionIndex)
                      ? "Remove Bookmark"
                      : "Bookmark Question"
                  }
                >
                  <ActionIcon
                    variant="light"
                    color={
                      bookmarkedQuestions.has(currentQuestionIndex)
                        ? "grape"
                        : "gray"
                    }
                    onClick={() => toggleBookmark(currentQuestionIndex)}
                  >
                    {bookmarkedQuestions.has(currentQuestionIndex) ? (
                      <IconBookmarkFilled size={16} />
                    ) : (
                      <IconBookmark size={16} />
                    )}
                  </ActionIcon>
                </Tooltip>
                <Badge size="md" variant="light" color="blue">
                  {currentQuestion?.type === "single"
                    ? "Single Choice"
                    : "Multiple Choice"}
                </Badge>
              </Group>
            </Group>

            <Text fw={500} fz="md" mb="xl">
              {currentQuestion?.title}
            </Text>

            <Stack gap="md">
              {currentQuestion?.options.map((option) => (
                <Paper
                  key={option.value}
                  p="md"
                  radius="md"
                  withBorder
                  className={`option-paper ${
                    answers[currentQuestion.id]?.includes(option.value)
                      ? "selected"
                      : ""
                  }`}
                  onClick={() => {
                    if (currentQuestion.type === "single") {
                      handleAnswerChange(currentQuestion.id, option.value);
                    } else {
                      const currentAnswers = answers[currentQuestion.id] || [];
                      const newAnswers = currentAnswers.includes(option.value)
                        ? currentAnswers.filter((v) => v !== option.value)
                        : [...currentAnswers, option.value];
                      handleAnswerChange(currentQuestion.id, newAnswers);
                    }
                  }}
                >
                  <Group justify="space-between">
                    <Text fz="sm">{option.label}</Text>
                    {currentQuestion.type === "single" ? (
                      <Radio
                        checked={answers[currentQuestion.id]?.includes(
                          option.value
                        )}
                        size="xs"
                        onChange={() => {}}
                        value={option.value}
                      />
                    ) : (
                      <Checkbox
                        checked={answers[currentQuestion.id]?.includes(
                          option.value
                        )}
                        onChange={() => {}}
                      />
                    )}
                  </Group>
                </Paper>
              ))}
            </Stack>

            <Group justify="space-between" mt="xl">
              <Button
                variant="light"
                leftSection={<IconChevronLeft size={16} />}
                onClick={handlePrevious}
                disabled={currentQuestionIndex === 0}
              >
                Previous
              </Button>
              {currentQuestionIndex === totalQuestions - 1 ? (
                <Button
                  color="green"
                  rightSection={<IconCheck size={16} />}
                  onClick={open}
                  loading={isSubmitting}
                  disabled={!allQuestionsAnswered}
                >
                  Submit Assessment
                </Button>
              ) : (
                <Button
                  variant="filled"
                  rightSection={<IconChevronRight size={16} />}
                  onClick={handleNext}
                  color={Colors.PurplePrimary}
                >
                  Next
                </Button>
              )}
            </Group>
          </Card>
        </Box>

        <Paper
          p="md"
          radius="md"
          withBorder
          w={300}
          style={{ position: "sticky", top: 20 }}
        >
          <Stack gap="md">
            <Group justify="space-between" align="center">
              <Text fw={600}>Question Navigation</Text>
              <SegmentedControl
                value={navigationView}
                onChange={(value) =>
                  setNavigationView(value as "all" | "bookmarked")
                }
                w="100%"
                data={[
                  { label: "All", value: "all" },
                  {
                    label: "Bookmarked",
                    value: "bookmarked",
                  },
                ]}
                size="sm"
              />
            </Group>

            <Grid container spacing={1}>
              {filteredQuestions?.map((question, index) => {
                const originalIndex =
                  assessment?.data?.questions.findIndex(
                    (q) => q.id === question.id
                  ) ?? 0;
                return (
                  <Grid key={question.id} sx={{ width: "20.33%" }}>
                    <Paper
                      //   p="xs"
                      w={45}
                      h={45}
                      radius="md"
                      withBorder
                      className="flex-row align-center justify-center"
                      style={{
                        cursor: "pointer",
                        backgroundColor:
                          currentQuestionIndex === originalIndex
                            ? "var(--mantine-color-blue-0)"
                            : isQuestionAnswered(question.id)
                            ? "var(--mantine-color-green-0)"
                            : undefined,
                        borderColor:
                          currentQuestionIndex === originalIndex
                            ? "var(--mantine-color-blue-3)"
                            : undefined,
                        textAlign: "center",
                      }}
                      onClick={() => setCurrentQuestionIndex(originalIndex)}
                    >
                      <Group justify="center" gap={4}>
                        <Text size="sm">{originalIndex + 1}</Text>
                        {bookmarkedQuestions.has(originalIndex) && (
                          <IconBookmarkFilled
                            size={12}
                            color={Colors.PurplePrimary}
                          />
                        )}
                      </Group>
                    </Paper>
                  </Grid>
                );
              })}
            </Grid>

            <Divider />

            <Stack gap="xs">
              <Group justify="space-between">
                <Text size="sm" c="dimmed">
                  Answered
                </Text>
                <Text size="sm" fw={500}>
                  {Object.keys(answers).length} of {totalQuestions}
                </Text>
              </Group>
              <Group justify="space-between">
                <Text size="sm" c="dimmed">
                  Bookmarked
                </Text>
                <Text size="sm" fw={500}>
                  {bookmarkedQuestions.size}
                </Text>
              </Group>
              <Group justify="space-between">
                <Text size="sm" c="dimmed">
                  Time Left
                </Text>
                <Text size="sm" fw={500}>
                  {formatTime(timeLeft)}
                </Text>
              </Group>
            </Stack>
          </Stack>
        </Paper>
      </Group>

      <Modal
        opened={opened}
        onClose={close}
        title="Submit Assessment"
        centered
        size="md"
      >
        <Stack>
          <Alert
            icon={<IconAlertCircle size={16} />}
            title="Are you sure?"
            color="blue"
            variant="light"
          >
            You are about to submit your assessment. This action cannot be
            undone. Please make sure you have answered all questions.
          </Alert>

          <Group justify="space-between" mt="md">
            <Text size="sm" c="dimmed">
              Questions Answered:{" "}
              <Text span fw={500} c="dark">
                {Object.keys(answers).length} of {totalQuestions}
              </Text>
            </Text>
            <Text size="sm" c="dimmed">
              Time Remaining:{" "}
              <Text span fw={500} c="dark">
                {formatTime(timeLeft)}
              </Text>
            </Text>
          </Group>

          {!allQuestionsAnswered && (
            <Alert
              icon={<IconX size={16} />}
              title="Incomplete Assessment"
              color="red"
              variant="light"
            >
              You have not answered all questions. Please go back and complete
              all questions before submitting.
            </Alert>
          )}

          <Group justify="flex-end" mt="xl">
            <Button variant="light" color="gray" onClick={close}>
              Cancel
            </Button>
            <Button
              color="green"
              onClick={handleSubmit}
              loading={isSubmitting}
              rightSection={<IconCheck size={16} />}
              disabled={!allQuestionsAnswered}
            >
              Submit
            </Button>
          </Group>
        </Stack>
      </Modal>
    </Container>
  );
};

export default SingleAssessment;
