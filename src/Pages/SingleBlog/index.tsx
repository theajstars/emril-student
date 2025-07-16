import React from "react";

import { useParams } from "react-router-dom";

import { Container } from "@mui/material";

import "./styles.scss";
const SingleBlog: React.FC = () => {
  const { blogID } = useParams();
  return (
    <Container>
      <div className="single-blog-container"></div>
    </Container>
  );
};

export default SingleBlog;
