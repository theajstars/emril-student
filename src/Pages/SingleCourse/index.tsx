import React, { useContext, useEffect } from "react";

import { useNavigate, useParams } from "react-router-dom";

import { Container } from "@mui/material";

import { Tabs, Text } from "@mantine/core";

import { IconNotebook, IconUserCircle } from "@tabler/icons-react";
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
            <Text mb={10} maw={600} fz={16}>
              {course?.data.description}
            </Text>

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

              <Tabs.Panel value="lessons">Gallery tab content</Tabs.Panel>
            </Tabs>
          </>
        )}
      </div>
    </Container>
  );
};

export default SingleCourse;
