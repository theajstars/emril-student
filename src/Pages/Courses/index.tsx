import { useContext, useEffect, useState } from "react";

import { Container, Grid2Props as GridProps } from "@mui/material";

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
} from "@mantine/core";

import { useForm } from "@mantine/form";
import { useDisclosure } from "@mantine/hooks";
import { IconEye, IconReload, IconX } from "@tabler/icons-react";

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
    md: 4,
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
  } = usePerformRequest<PaginatedResponse<PlanProps[]>>({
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
          <Text className="label">Courses</Text>
          <div className="flex-row align-center">
            <Button
              color={Colors.PurplePrimary}
              variant="outline"
              onClick={reloadCourses}
              loading={isLoadingCourses}
              rightSection={<IconReload size={16} />}
            >
              Reload
            </Button>
          </div>
        </div>
        <Divider w="100%" my={10} />
        <Select
          w={200}
          {...filterForm.getInputProps("isActive")}
          {...selectProps}
          label="Filter by status"
          data={[
            ...YesOrNoList.map((item) => {
              return {
                value: item.value,
                label: item.alternativeLabel,
              };
            }),
            {
              value: "unspecified",
              label: "All",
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
                <DisplayAlert
                  title="No Courses Found"
                  children={
                    <>
                      <Text>No courses found!</Text>
                      <Text fz="sm" c="dimmed">
                        You have not purchased any courses yet.
                      </Text>
                    </>
                  }
                />
              ) : (
                <DatagridDisplay
                  rows={courses?.data.filter(
                    (t) => t.id !== context?.profile?.id
                  )}
                  isLoading={isLoadingCourses}
                  columns={[
                    {
                      field: "createdAt",
                      flex: 1,
                      headerName: "Creation Date",
                      renderCell: (
                        params: GridRenderCellParams<CourseProps>
                      ) => (
                        <div className="flex-row flex-1 align-center">
                          <Text {...textProps}>
                            {dayjs(params.row.createdAt).format(
                              "ddd, MMMM DD YYYY"
                            )}
                          </Text>
                        </div>
                      ),
                    },
                    {
                      field: "name",
                      flex: 1,
                      headerName: "Name",
                      renderCell: (
                        params: GridRenderCellParams<CourseProps>
                      ) => (
                        <div className="flex-row flex-1 align-center">
                          <Text {...textProps}>{params.row.name}</Text>
                        </div>
                      ),
                    },

                    {
                      field: "isActive",
                      width: 140,
                      headerName: "Status",
                      renderCell: (
                        params: GridRenderCellParams<CourseProps>
                      ) => (
                        <div className="flex-row flex-1 align-center">
                          <Text
                            {...textProps}
                            c={
                              params.row.isActive
                                ? Colors.GreenSecondary
                                : Colors.RedPrimary
                            }
                          >
                            {params.row.isActive ? "Active" : "Inactive"}
                          </Text>
                        </div>
                      ),
                    },
                    {
                      headerName: "Actions",
                      field: "id",
                      width: 140,

                      renderCell: (
                        params: GridRenderCellParams<CourseProps>
                      ) => (
                        <div className="flex-row flex-1 align-center">
                          <div className="flex-row align-center">
                            <ActionIcon
                              variant="subtle"
                              onClick={() => {
                                OpenCourseModal();

                                setViewingCourse(params.row);
                              }}
                            >
                              <IconEye size={18} />
                            </ActionIcon>
                          </div>
                        </div>
                      ),
                    },
                  ]}
                />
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
