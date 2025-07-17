import React, { useState, useContext } from "react";

import { useParams, useNavigate } from "react-router-dom";

import { Container, Button as MuiButton } from "@mui/material";
import {
  Text,
  Card,
  Group,
  ActionIcon,
  Badge,
  Divider,
  Button,
  Menu,
  Avatar,
} from "@mantine/core";
import {
  IconHeart,
  IconHeartFilled,
  IconMessage,
  IconUser,
  IconDashboard,
  IconLogout,
  IconChevronDown,
} from "@tabler/icons-react";

import { PerformRequest, usePerformRequest } from "../../Lib/usePerformRequest";
import { NonPaginatedResponse } from "../../Lib/responses";
import { BlogProps, StudentProps } from "../../Lib/types";

import { Endpoints } from "../../Lib/endpoints";

import "./styles.scss";
import { HttpSuccessCodesObj, LogoSmall } from "../../Lib/data";
import { AppContext } from "../Dashboard";

const SingleBlog: React.FC = () => {
  const { blogID } = useParams();
  const navigate = useNavigate();
  const [isLiked, setIsLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(0);

  const { data, response, isLoading, error } = usePerformRequest<
    NonPaginatedResponse<BlogProps>
  >({
    route: Endpoints.GetSingleBlog(blogID as string).route,
    method: Endpoints.GetSingleBlog(blogID as string).method,
  });

  const {
    data: studentProfile,
    response: studentProfileResponse,
    reloadData: reloadStudentProfile,
    isLoading: isLoadingProfile,
  } = usePerformRequest<NonPaginatedResponse<StudentProps>>({
    method: Endpoints.GetStudentProfile().method,
    route: Endpoints.GetStudentProfile().route,
  });

  // Initialize likes count and check if user has liked when data loads
  React.useEffect(() => {
    if (data?.data) {
      setLikesCount(data.data.likes.length);
      // Check if current user has liked (you might need to implement user context)
      // For now, randomly set to demonstrate functionality
      setIsLiked(
        data.data.likes.filter((l) => l.studentID === studentProfile?.data?.id)
          ? true
          : false
      );
    }
  }, [data]);

  const handleLike = async () => {
    try {
      // Toggle like state optimistically
      setIsLiked(!isLiked);
      setLikesCount((prev) => (isLiked ? prev - 1 : prev + 1));

      // Here you would make API call to like/unlike the blog
      // const response = await fetch(Endpoints.LikeBlog(blogID).route, {
      //   method: Endpoints.LikeBlog(blogID).method,
      //   headers: { 'Authorization': `Bearer ${token}` }
      // });
    } catch (error) {
      // Revert on error
      setIsLiked(isLiked);
      setLikesCount((prev) => (isLiked ? prev + 1 : prev - 1));
      console.error("Error toggling like:", error);
    }
  };

  console.log(data);

  const [isTogglingLike, setIsTogglingLike] = useState(false);
  const ToggleLikeBlog = async () => {
    setIsTogglingLike(true);
    const r = await PerformRequest({
      route: Endpoints.GetToggleLikeBlog(blogID as string).route,
      method: Endpoints.GetToggleLikeBlog(blogID as string).method,
      callback: () => {
        setIsTogglingLike(false);
      },
    });
    setIsTogglingLike(false);
    if (r) {
      if (r.status === HttpSuccessCodesObj.Success) {
        setIsLiked(!isLiked);
        setLikesCount((prev) => (isLiked ? prev - 1 : prev + 1));
      }
    }

    console.log(r);
  };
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
              {studentProfile?.data ? (
                // User is logged in - show back to blogs + menu
                <>
                  <MuiButton
                    variant="outlined"
                    className="single-blog-navbar-btn"
                    onClick={() => navigate("/blogs")}
                  >
                    Back to Blogs
                  </MuiButton>
                  <Menu shadow="md" width={200} position="bottom-end">
                    <Menu.Target>
                      <Button
                        variant="light"
                        color="violet"
                        radius="xl"
                        rightSection={<IconChevronDown size={14} />}
                        className="single-blog-navbar-btn user-menu-btn"
                      >
                        <Group gap="xs" align="center">
                          <Avatar size="sm" color="violet">
                            <IconUser size={16} />
                          </Avatar>
                          <Text size="sm" fw={600}>
                            {studentProfile.data.name || "Student"}
                          </Text>
                        </Group>
                      </Button>
                    </Menu.Target>

                    <Menu.Dropdown className="user-menu-dropdown">
                      <Menu.Item
                        leftSection={<IconDashboard size={16} />}
                        onClick={() => navigate("/d")}
                        className="user-menu-item"
                      >
                        Dashboard
                      </Menu.Item>
                      <Menu.Divider />
                      <Menu.Item
                        leftSection={<IconLogout size={16} />}
                        onClick={() => {
                          localStorage.clear();
                          window.location.href = "/";
                        }}
                        className="user-menu-item logout-item"
                        color="red"
                      >
                        Logout
                      </Menu.Item>
                    </Menu.Dropdown>
                  </Menu>
                </>
              ) : (
                // User is not logged in - show login/signup buttons
                <>
                  <MuiButton
                    variant="outlined"
                    className="single-blog-navbar-btn"
                    onClick={() => navigate("/blogs")}
                  >
                    Back to Blogs
                  </MuiButton>
                  <MuiButton
                    variant="outlined"
                    className="single-blog-navbar-btn"
                    onClick={() => navigate("/login")}
                  >
                    Login
                  </MuiButton>
                  <MuiButton
                    variant="contained"
                    className="single-blog-navbar-btn single-blog-navbar-cta"
                    onClick={() => navigate("/sign-up")}
                  >
                    Sign Up
                  </MuiButton>
                </>
              )}
            </div>
          </div>
        </Container>
      </nav>

      <Container maxWidth="xl">
        <div className="single-blog-container">
          {data?.data && (
            <>
              {/* Blog Header Card */}
              <Card className="blog-header-card" radius="xl" p="xl" mb="xl">
                <Group justify="space-between" align="flex-start" mb="lg">
                  <div style={{ flex: 1 }}>
                    <Text component="h1" className="blog-header-title" mb="md">
                      {data.data.title}
                    </Text>
                    <Text className="blog-header-description" mb="lg">
                      {data.data.description}
                    </Text>

                    {/* Tags */}
                    <Group gap="xs" mb="lg">
                      {data.data.tags.map((tag) => (
                        <Badge
                          key={tag}
                          variant="light"
                          color="violet"
                          radius="xl"
                          className="blog-tag"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </Group>

                    {/* Author and Date */}
                    <Text size="sm" className="blog-meta" mb="lg">
                      By {data.data.createdBy} •{" "}
                      {new Date(data.data.createdAt).toLocaleDateString()}
                    </Text>
                  </div>
                </Group>

                <Divider className="blog-divider" mb="lg" />

                {/* Engagement Stats */}
                <Group justify="space-between" align="center">
                  <Group gap="xl">
                    <Group gap="xs" align="center">
                      <ActionIcon
                        variant={isLiked ? "filled" : "light"}
                        color="red"
                        size="lg"
                        radius="xl"
                        onClick={ToggleLikeBlog}
                        loading={isTogglingLike}
                        className="like-button"
                      >
                        {isLiked ? (
                          <IconHeartFilled size={20} />
                        ) : (
                          <IconHeart size={20} />
                        )}
                      </ActionIcon>
                      <Text size="sm" fw={600} className="engagement-text">
                        {likesCount} {likesCount === 1 ? "Like" : "Likes"}
                      </Text>
                    </Group>

                    <Group gap="xs" align="center">
                      <ActionIcon
                        variant="light"
                        color="blue"
                        size="lg"
                        radius="xl"
                        className="comment-button"
                      >
                        <IconMessage size={20} />
                      </ActionIcon>
                      <Text size="sm" fw={600} className="engagement-text">
                        {data.data.comments.length}{" "}
                        {data.data.comments.length === 1
                          ? "Comment"
                          : "Comments"}
                      </Text>
                    </Group>
                  </Group>

                  <Button
                    variant="gradient"
                    gradient={{ from: "violet", to: "blue", deg: 90 }}
                    radius="xl"
                    size="md"
                    className="share-button"
                  >
                    Share Article
                  </Button>
                </Group>
              </Card>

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
