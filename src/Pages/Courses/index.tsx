import { useContext, useEffect, useState } from "react";

import {
  Container,
  Grid2 as Grid,
  Grid2Props as GridProps,
} from "@mui/material";

import {
  ActionIcon,
  Button,
  CopyButton,
  Divider,
  Modal,
  Select,
  SelectProps,
  Table,
  Text,
  TextProps,
  Tooltip,
  Badge,
  Paper,
  Card,
  Group,
} from "@mantine/core";

import { useForm } from "@mantine/form";
import { useDisclosure } from "@mantine/hooks";
import {
  IconEye,
  IconReload,
  IconX,
  IconClock,
  IconBook,
} from "@tabler/icons-react";

import { GridRenderCellParams } from "@mui/x-data-grid";
import dayjs from "dayjs";

import { Colors, YesOrNoList } from "../../Lib/data";
import { CourseProps, PaginationProps, PlanProps } from "../../Lib/types";

import DatagridDisplay from "../../Components/DatagridDisplay";
import DisplayAlert from "../../Components/DisplayAlert";
import MegaLoader from "../../Components/MegaLoader";
import { Endpoints } from "../../Lib/endpoints";
import { generateRandomString, getEllipsisFromString } from "../../Lib/methods";
import { PaginatedResponse } from "../../Lib/responses";
import { usePerformRequest } from "../../Lib/usePerformRequest";
import { AppContext } from "../Dashboard";

import { Link } from "react-router-dom";
import "./styles.scss";

const selectProps: SelectProps = {
  allowDeselect: false,
};
const gridItemProps: GridProps = {
  size: {
    xl: 3,
    lg: 4,
    md: 6,
    sm: 6,
    xs: 12,
  },
};
const Courses: React.FC = () => {
  const context = useContext(AppContext);
  const [pagination, setPagination] = useState<PaginationProps>({
    page: 1,
    limit: 20,
  });

  const filterForm = useForm({
    initialValues: {
      isActive: "unspecified",
    },
    validate: {
      isActive: (value) =>
        value && value.length > 0 ? null : "Please select a role",
    },
  });

  const {
    data: courses,
    reloadData: reloadCourses,
    isLoading: isLoadingCourses,
  } = usePerformRequest<PaginatedResponse<CourseProps[]>>({
    route: Endpoints.GetPurchasedCourses().route,
    method: Endpoints.GetPurchasedCourses().method,
  });
  useEffect(() => {
    reloadCourses();
  }, [filterForm.values.isActive]);

  const [courseImageFiles, setCourseImageFiles] = useState<File[]>([]);
  const courseForm = useForm<CourseProps>({
    initialValues: {
      id: "",
      name: "",
      description: "",
      thumbnail: "",
      images: [],
      planID: "",
      teacherHistory: [],
      isActive: false,
      createdAt: 0,
      createdBy: "",
      teacherID: "",
    },
  });

  const [viewingCourse, setViewingCourse] = useState<CourseProps>();

  const [
    isCourseModalOpened,
    { open: OpenCourseModal, close: CloseCourseModal },
  ] = useDisclosure(false);

  const [isCreatingOrUpdatingCourse, setCreatingOrUpdatingCourse] =
    useState<boolean>(false);

  const textProps: TextProps = {
    fz: 13,
    className: "table-value",
  };
  const showImageCarousel =
    courseImageFiles.length > 0 || courseForm.values.images.length > 0;
  return (
    <Container maxWidth="lg">
      <div className="courses-container">
        <div className="component-header flex-row align-end justify-between">
          <div className="header-content">
            <Text
              className="label"
              fw={700}
              fz={28}
              style={{
                background: "linear-gradient(45deg, #228be6, #4dabf7)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              My Courses
            </Text>
            <Text c="dimmed" fz="sm" mt={4}>
              Explore and manage your purchased courses
            </Text>
          </div>
          <div className="flex-row align-center">
            <Button
              color={Colors.PurplePrimary}
              variant="light"
              onClick={reloadCourses}
              loading={isLoadingCourses}
              rightSection={<IconReload size={16} />}
              radius="xl"
              size="md"
            >
              Refresh Courses
            </Button>
          </div>
        </div>
        <Divider w="100%" my={20} color="gray.2" style={{ opacity: 0.5 }} />
        <Select
          w={220}
          {...filterForm.getInputProps("isActive")}
          {...selectProps}
          label="Filter by status"
          radius="md"
          size="md"
          data={[
            ...YesOrNoList.map((item) => {
              return {
                value: item.value,
                label: item.alternativeLabel,
              };
            }),
            {
              value: "unspecified",
              label: "All Courses",
            },
          ]}
        />

        <div className="courses">
          {isLoadingCourses ? (
            <MegaLoader
              size={50}
              containerStyle={{
                marginTop: 45,
                marginBottom: 45,
              }}
            />
          ) : (
            <>
              {!courses?.data || courses?.data.length === 0 ? (
                <Paper p={40} radius="md" withBorder className="empty-state">
                  <div className="empty-state-content">
                    <IconBook
                      size={48}
                      color={Colors.BluePrimary}
                      style={{ opacity: 0.5 }}
                    />
                    <Text fw={600} fz={20} mt={16} c={Colors.BluePrimary}>
                      No Courses Found
                    </Text>
                    <Text fz="sm" c="dimmed" ta="center" mt={8}>
                      You haven't purchased any courses yet. Start your learning
                      journey today!
                    </Text>
                    <Button
                      variant="light"
                      color="blue"
                      radius="xl"
                      mt={24}
                      size="md"
                    >
                      Browse Courses
                    </Button>
                  </div>
                </Paper>
              ) : (
                <Grid container spacing={3}>
                  {courses?.data
                    .filter((t) => t.id !== context?.profile?.id)
                    .map((course) => (
                      <Grid {...gridItemProps} key={course.id}>
                        <Card
                          shadow="sm"
                          padding="lg"
                          radius="md"
                          withBorder
                          className="course-card"
                          style={{
                            backgroundImage:
                              course.thumbnail && course.thumbnail !== ""
                                ? `url(${course.thumbnail})`
                                : course.images && course.images.length > 0
                                ? `url(${course.images[0]})`
                                : "none",
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                          }}
                        >
                          <div className="course-card-content">
                            <Group justify="space-between" mb="xs">
                              <Text fw={500} lineClamp={2} c="white">
                                {course.name}
                              </Text>
                              <Badge
                                color={course.isActive ? "green" : "red"}
                                variant="light"
                              >
                                {course.isActive ? "Active" : "Inactive"}
                              </Badge>
                            </Group>

                            <Text size="sm" c="white" lineClamp={3} mb="md">
                              {course.description}
                            </Text>

                            <Group gap="xs" mb="md" className="created-date">
                              <IconClock size={14} style={{ opacity: 0.7 }} />
                              <Text
                                size="sm"
                                c="white"
                                style={{ opacity: 0.7 }}
                              >
                                Created{" "}
                                {dayjs(course.createdAt).format("MMM DD, YYYY")}
                              </Text>
                            </Group>

                            <Button
                              variant="filled"
                              color={Colors.PurplePrimary}
                              fullWidth
                              leftSection={<IconEye size={16} />}
                              onClick={() => {
                                OpenCourseModal();
                                setViewingCourse(course);
                              }}
                              radius="md"
                              size="sm"
                            >
                              View Details
                            </Button>
                          </div>
                        </Card>
                      </Grid>
                    ))}
                </Grid>
              )}
            </>
          )}
        </div>
      </div>
      <Modal
        opened={isCourseModalOpened}
        onClose={CloseCourseModal}
        centered
        size="lg"
        withCloseButton={false}
        styles={{
          content: {
            background: "linear-gradient(145deg, #ffffff 0%, #f8f9fa 100%)",
            borderRadius: "16px",
            boxShadow: "0 8px 32px rgba(0, 0, 0, 0.1)",
          },
          header: {
            margin: 0,
            padding: "24px 24px 0",
          },
          body: {
            padding: "24px",
          },
        }}
        transitionProps={{
          transition: "fade",
          duration: 200,
        }}
      >
        <div className="course-modal flex-col">
          <div className="flex-row align-center width-100 justify-between">
            <div className="flex-row align-center">
              <Text
                tt="capitalize"
                c={Colors.BluePrimary}
                fw={600}
                fz={20}
                style={{
                  background: "linear-gradient(45deg, #228be6, #4dabf7)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Course Details
              </Text>
            </div>
            <ActionIcon
              variant="light"
              color={Colors.BluePrimary}
              onClick={CloseCourseModal}
              size="lg"
              radius="xl"
              styles={(theme) => ({
                root: {
                  transition: "all 0.2s ease",
                  "&:hover": {
                    transform: "rotate(90deg)",
                    backgroundColor: theme.colors.blue[0],
                  },
                },
              })}
            >
              <IconX size={18} />
            </ActionIcon>
          </div>

          {viewingCourse && (
            <>
              <div className="course-details-container">
                <div
                  className="course-thumbnail"
                  style={{
                    backgroundImage:
                      viewingCourse.thumbnail && viewingCourse.thumbnail !== ""
                        ? `url(${viewingCourse.thumbnail})`
                        : viewingCourse.images &&
                          viewingCourse.images.length > 0
                        ? `url(${viewingCourse.images[0]})`
                        : "none",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                />

                <div className="course-header">
                  <div className="course-title">
                    <Text fw={700} fz={24} c={Colors.BluePrimary}>
                      {viewingCourse.name}
                    </Text>
                    <Badge
                      color={viewingCourse.isActive ? "green" : "red"}
                      variant="light"
                      size="lg"
                      radius="xl"
                    >
                      {viewingCourse.isActive ? "Active" : "Inactive"}
                    </Badge>
                  </div>
                  <Text c="dimmed" fz="sm" mt={4}>
                    Created on{" "}
                    {dayjs(viewingCourse.createdAt).format("MMMM DD, YYYY")}
                  </Text>
                </div>

                <Paper
                  withBorder
                  p="xl"
                  radius="md"
                  mt={24}
                  className="description-card"
                >
                  <Text fw={600} mb={12} c={Colors.BluePrimary}>
                    Description
                  </Text>
                  <CopyButton value={viewingCourse.description}>
                    {({ copied, copy }) => (
                      <Tooltip
                        label={copied ? "Copied!" : "Copy to clipboard"}
                        position="top"
                        withArrow
                        transitionProps={{ transition: "fade", duration: 200 }}
                      >
                        <div
                          className="pointer flex-row align-center copy-button"
                          onClick={copy}
                          style={{
                            color: copied
                              ? Colors.PurplePrimary
                              : Colors.BluePrimary,
                          }}
                        >
                          <Text>{viewingCourse.description}</Text>
                        </div>
                      </Tooltip>
                    )}
                  </CopyButton>
                </Paper>

                <div className="course-actions" style={{ marginTop: 32 }}>
                  <Link to={`/d/course/${viewingCourse.id}`}>
                    <Button
                      color={Colors.PurplePrimary}
                      size="md"
                      radius="xl"
                      styles={(theme) => ({
                        root: {
                          transition: "all 0.2s ease",
                          "&:hover": {
                            transform: "translateY(-2px)",
                            boxShadow: theme.shadows.md,
                          },
                        },
                      })}
                    >
                      View Full Course
                    </Button>
                  </Link>
                </div>
              </div>
            </>
          )}
        </div>
      </Modal>
    </Container>
  );
};

export default Courses;
