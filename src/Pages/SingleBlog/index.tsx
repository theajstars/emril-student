import React from "react";

import { useParams, useNavigate } from "react-router-dom";

import { Container, Button } from "@mui/material";

import { usePerformRequest } from "../../Lib/usePerformRequest";
import { NonPaginatedResponse } from "../../Lib/responses";
import { BlogProps } from "../../Lib/types";

import { Endpoints } from "../../Lib/endpoints";

import "./styles.scss";
import { LogoSmall } from "../../Lib/data";
import { Text } from "@mantine/core";

const SingleBlog: React.FC = () => {
  const { blogID } = useParams();
  const navigate = useNavigate();
  const { data, response, isLoading, error } = usePerformRequest<
    NonPaginatedResponse<BlogProps>
  >({
    route: Endpoints.GetSingleBlog(blogID as string).route,
    method: Endpoints.GetSingleBlog(blogID as string).method,
  });
  console.log(data);
  return (
    <div className="single-blog-bg">
      {/* Navbar */}
      <nav className="single-blog-navbar">
        <Container maxWidth="lg" className="single-blog-navbar-content">
          <div className="single-blog-navbar-inner">
            <button
              className="single-blog-navbar-logo"
              onClick={() => navigate("/")}
              aria-label="Home"
            >
              <img
                src={LogoSmall}
                alt="Logo"
                className="single-blog-logo-img"
              />
            </button>
            <div className="single-blog-navbar-links">
              <Button
                variant="outlined"
                className="single-blog-navbar-btn"
                onClick={() => navigate("/blogs")}
              >
                Back to Blogs
              </Button>
              <Button
                variant="outlined"
                className="single-blog-navbar-btn"
                onClick={() => navigate("/login")}
              >
                Login
              </Button>
              <Button
                variant="contained"
                className="single-blog-navbar-btn single-blog-navbar-cta"
                onClick={() => navigate("/sign-up")}
              >
                Sign Up
              </Button>
            </div>
          </div>
        </Container>
      </nav>

      <Container maxWidth="xl">
        <div className="single-blog-container">
          {data?.data && (
            <>
              <Text ml={20} mb={10} fw={500} fz={24} className="blog-title">
                {data.data.title}
              </Text>

              <div
                className="blog-content"
                dangerouslySetInnerHTML={{ __html: data.data.content }}
              />
            </>
          )}
        </div>
      </Container>
    </div>
  );
};

export default SingleBlog;
