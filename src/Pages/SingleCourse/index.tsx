import React, { useContext, useEffect } from "react";

import { useNavigate, useParams } from "react-router-dom";

import { Container } from "@mui/material";

import {
  Box,
  Paper,
  Spoiler,
  Tabs,
  Text,
  Accordion,
  Anchor,
} from "@mantine/core";

import {
  IconChevronRight,
  IconClock,
  IconNotebook,
  IconUserCircle,
  IconPlayerPlay,
  IconFileText,
  IconDownload,
} from "@tabler/icons-react";
import MegaLoader from "../../Components/MegaLoader";
import { Colors, HttpErrorCodes } from "../../Lib/data";
import { Endpoints } from "../../Lib/endpoints";
import { DefaultErrorNotification } from "../../Lib/methods";
import { NonPaginatedResponse, PaginatedResponse } from "../../Lib/responses";
import { CourseProps, LessonProps, TeacherProps } from "../../Lib/types";
import { usePerformRequest } from "../../Lib/usePerformRequest";

import { AppContext } from "../Dashboard";

import "./styles.scss";

const SingleCourse: React.FC = () => {
  const context = useContext(AppContext);
  const { courseID } = useParams();
  const navigate = useNavigate();
  const {
    data: course,
    isLoading: isLoadingCourse,
    reloadData: reloadCourse,
    response: courseAxiosResponse,
  } = usePerformRequest<NonPaginatedResponse<CourseProps>>({
    route: Endpoints.GetSingleCourseDetails(courseID as string).route,
    method: Endpoints.GetSingleCourseDetails(courseID as string).method,
  });

  const {
    data: teacher,
    isLoading: isLoadingTeacher,
    reloadData: reloadTeacher,
    response: teacherAxiosResponse,
  } = usePerformRequest<NonPaginatedResponse<TeacherProps>>({
    route: Endpoints.GetSingleTeacherProfile(course?.data?.teacherID as string)
      .route,
    method: Endpoints.GetSingleTeacherProfile(course?.data?.teacherID as string)
      .method,
  });

  const {
    data: lessons,
    isLoading: isLoadingLessons,
    reloadData: reloadLessons,
    response: lessonsAxiosResponse,
  } = usePerformRequest<PaginatedResponse<LessonProps[]>>({
    route: Endpoints.GetLessonsUnderCourse(courseID as string, 1, 30).route,
    method: Endpoints.GetLessonsUnderCourse(courseID as string, 1, 30).method,
  });

  useEffect(() => {
    if (courseAxiosResponse) {
      if (HttpErrorCodes.includes(courseAxiosResponse.status)) {
        DefaultErrorNotification("Could not get course details!");
        navigate("/d/courses");
      }
    }
  }, [isLoadingCourse, courseAxiosResponse]);

  return (
    <Container maxWidth="lg">
      <div className="single-course-container">
        {isLoadingCourse ? (
          <MegaLoader />
        ) : (
          <>
            <Text fw={700} fz={21} c={Colors.PurplePrimary}>
              {course?.data.name}
            </Text>
            <Spoiler maxHeight={70} showLabel="Show more" hideLabel="Hide">
              <Text mb={10} maw={1200} fz={14}>
                {course?.data.description}
              </Text>
            </Spoiler>
            <br />
            <div className="flex-row align-center">
              <IconUserCircle
                color={
                  course?.data?.teacherID && course?.data?.teacherID?.length > 0
                    ? Colors.BluePrimary
                    : Colors.GraySecondary
                }
              />
              &nbsp;
              {course?.data?.teacherID &&
              course?.data?.teacherID?.length > 0 ? (
                <Text fz={16} c={Colors.BluePrimary}>
                  {teacher?.data?.name}
                </Text>
              ) : (
                <Text
                  fz={15}
                  c={Colors.OrangePrimary}
                  style={{
                    textDecoration: "underline",
                    textDecorationColor: Colors.OrangePrimary,
                    textDecorationThickness: 1,
                    textUnderlineOffset: 4,
                    textDecorationStyle: "dashed",
                  }}
                >
                  No teacher assigned
                </Text>
              )}
            </div>

            <Tabs mt={25} defaultValue="lessons" variant="pills">
              <Tabs.List grow>
                <Tabs.Tab
                  value="lessons"
                  leftSection={<IconNotebook size={19} />}
                >
                  Lessons
                </Tabs.Tab>
              </Tabs.List>

              <Tabs.Panel value="lessons">
                <Box mt={20}>
                  <Accordion>
                    {lessons?.data?.map(
                      (lesson: LessonProps, index: number) => (
                        <Accordion.Item key={lesson.id} value={lesson.id}>
                          <Accordion.Control>
                            <div className="flex-row space-between align-center">
                              <div
                                className="flex-row align-center"
                                style={{ flex: 1 }}
                              >
                                <div
                                  style={{
                                    width: 20,
                                    height: 20,
                                    borderRadius: "50%",
                                    background: Colors.BluePrimary,
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    marginRight: 12,
                                  }}
                                >
                                  <Text c="white" fw={500} size="xs">
                                    {index + 1}
                                  </Text>
                                </div>
                                <div className="flex-row align-center">
                                  <IconPlayerPlay
                                    size={16}
                                    style={{ marginRight: 8, opacity: 0.7 }}
                                  />
                                  <Text fw={500} size="md">
                                    {lesson.title}
                                  </Text>
                                </div>
                              </div>
                              <div
                                className="flex-row align-center"
                                style={{ marginLeft: 20 }}
                              >
                                <IconClock size={16} style={{ opacity: 0.5 }} />
                                <Text size="sm" ml={6} c="dimmed">
                                  {lesson.runTimes?.[0]
                                    ? `${Math.round(
                                        lesson.runTimes[0] / 60
                                      )} mins`
                                    : "Duration N/A"}
                                </Text>
                              </div>
                            </div>
                          </Accordion.Control>
                          <Accordion.Panel>
                            <Text c="dimmed" size="sm" mb={12}>
                              {lesson.description}
                            </Text>
                            <div className="flex-row" style={{ gap: "12px" }}>
                              <Anchor
                                component="button"
                                onClick={() =>
                                  navigate(
                                    `/d/lessons/${lesson.id}/assessments`
                                  )
                                }
                                className="flex-row align-center"
                                style={{
                                  color: Colors.BluePrimary,
                                  padding: "4px 10px",
                                  borderRadius: "4px",
                                  border: `1px solid ${Colors.BluePrimary}40`,
                                  transition: "all 0.2s ease",
                                  background: "transparent",
                                  "&:hover": {
                                    background: `${Colors.BluePrimary}10`,
                                    borderColor: Colors.BluePrimary,
                                    transform: "translateY(-1px)",
                                  },
                                }}
                              >
                                <IconFileText
                                  size={14}
                                  style={{ marginRight: 6 }}
                                />
                                <Text fw={500} size="sm">
                                  View Assessments
                                </Text>
                              </Anchor>
                              <Anchor
                                component="button"
                                onClick={() =>
                                  navigate(`/d/lessons/${lesson.id}/materials`)
                                }
                                className="flex-row align-center"
                                style={{
                                  color: Colors.BluePrimary,
                                  padding: "4px 10px",
                                  borderRadius: "4px",
                                  border: `1px solid ${Colors.BluePrimary}40`,
                                  transition: "all 0.2s ease",
                                  background: "transparent",
                                  "&:hover": {
                                    background: `${Colors.BluePrimary}10`,
                                    borderColor: Colors.BluePrimary,
                                    transform: "translateY(-1px)",
                                  },
                                }}
                              >
                                <IconDownload
                                  size={14}
                                  style={{ marginRight: 6 }}
                                />
                                <Text fw={500} size="sm">
                                  Download Materials
                                </Text>
                              </Anchor>
                            </div>
                          </Accordion.Panel>
                        </Accordion.Item>
                      )
                    )}
                  </Accordion>

                  {(!lessons?.data || lessons.data.length === 0) && (
                    <Paper
                      p={30}
                      mt={10}
                      style={{
                        textAlign: "center",
                        background: "#f8f9fa",
                      }}
                    >
                      <IconNotebook size={40} style={{ opacity: 0.3 }} />
                      <Text mt={10} fw={500}>
                        No lessons available yet
                      </Text>
                      <Text size="sm" c="dimmed">
                        Check back later for new content
                      </Text>
                    </Paper>
                  )}
                </Box>
              </Tabs.Panel>
            </Tabs>
          </>
        )}
      </div>
    </Container>
  );
};

export default SingleCourse;
