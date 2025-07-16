import React from "react";

import { useParams } from "react-router-dom";

import { Container } from "@mui/material";

import { usePerformRequest } from "../../Lib/usePerformRequest";
import { NonPaginatedResponse } from "../../Lib/responses";
import { BlogProps } from "../../Lib/types";

import { Endpoints } from "../../Lib/endpoints";

import "./styles.scss";
import { LogoSmall } from "../../Lib/data";

const SingleBlog: React.FC = () => {
  const { blogID } = useParams();
  const { data, response, isLoading, error } = usePerformRequest<
    NonPaginatedResponse<BlogProps>
  >({
    route: Endpoints.GetSingleBlog(blogID as string).route,
    method: Endpoints.GetSingleBlog(blogID as string).method,
  });
  console.log(data);
  return (
    <Container>
      <div className="single-blog-container">
        {data?.data && (
          <div
            className="blog-content"
            dangerouslySetInnerHTML={{ __html: data.data.content }}
          />
        )}
      </div>
    </Container>
  );
};

export default SingleBlog;
