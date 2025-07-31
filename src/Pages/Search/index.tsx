import React, { useState } from "react";

import { Container } from "@mui/material";
import { useForm } from "@mantine/form";
import { Endpoints } from "../../Lib/endpoints";
import { PerformRequest } from "../../Lib/usePerformRequest";
import { CourseProps } from "../../Lib/types";
import { NonPaginatedResponse } from "../../Lib/responses";
import { DefaultWarningNotification } from "../../Lib/methods";
import { useTranslation } from "react-i18next";

const SearchPage: React.FC = () => {
  const { t } = useTranslation();

  const searchForm = useForm({
    initialValues: {
      search: "",
    },
    validate: {
      search: (value) =>
        value && value.length > 0 ? null : t("error.required"),
    },
  });
  const [isLoading, setLoading] = useState(false);

  const [searchResults, setSearchResults] = useState<CourseProps[]>([]);
  const SearchForCourses = async (search: string) => {
    setLoading(true);
    const r = await PerformRequest<NonPaginatedResponse<CourseProps[]>>({
      method: Endpoints.GetSearchCourses().method,
      route: Endpoints.GetSearchCourses().route,
      data: { search },
      callback: () => {
        setLoading(false);
      },
    });
    setLoading(false);
    if (r) {
      if (r?.data?.data.length > 0) {
        setSearchResults(r.data.data);
      } else {
        DefaultWarningNotification(t("courses.noCourses"));
      }
    }
  };
  return (
    <Container maxWidth="xl">
      <div className="search-page-container"></div>
    </Container>
  );
};

export default SearchPage;
