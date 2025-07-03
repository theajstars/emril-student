import React from "react";

import { Container } from "@mui/material";

import "./styles.scss";
import { useParams } from "react-router-dom";
import { usePerformRequest } from "../../Lib/usePerformRequest";
import { NonPaginatedResponse } from "../../Lib/responses";
import { MaterialProps } from "../../Lib/types";
import { Endpoints } from "../../Lib/endpoints";

const LessonMaterials: React.FC = () => {
  const { lessonID } = useParams();
  const { data: materials, isLoading } = usePerformRequest<
    NonPaginatedResponse<MaterialProps[]>
  >({
    method: Endpoints.GetLessonMaterials(lessonID as string).method,
    route: Endpoints.GetLessonMaterials(lessonID as string).route,
  });
  return (
    <Container>
      <div className="course-materials-container"></div>
    </Container>
  );
};

export default LessonMaterials;
