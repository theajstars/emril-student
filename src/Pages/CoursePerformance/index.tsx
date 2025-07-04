import React, { useEffect } from "react";
import { useParams } from "react-router-dom";

import {} from "@mantine/core";
import { Container } from "@mui/material";

import "./styles.scss";
import { usePerformRequest } from "../../Lib/usePerformRequest";
import { NonPaginatedResponse } from "../../Lib/responses";
import { AttemptProps } from "../../Lib/types/assessment";
import { Endpoints } from "../../Lib/endpoints";

const CoursePerformance = () => {
  const { courseID } = useParams();

  const {
    data: performanceData,
    isLoading,
    error,
    reloadData,
  } = usePerformRequest<NonPaginatedResponse<AttemptProps[]>>({
    method: Endpoints.GetStudentPerformanceInSingleCourse(courseID as string)
      .method,
    route: Endpoints.GetStudentPerformanceInSingleCourse(courseID as string)
      .route,
  });

  return (
    <Container>
      <div className="course-performance-container"></div>
    </Container>
  );
};

export default CoursePerformance;
