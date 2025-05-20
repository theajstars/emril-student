import { useContext, useEffect, useState } from "react";

import { Container, Grid2Props as GridProps } from "@mui/material";

import {
  ActionIcon,
  Button,
  Checkbox,
  CopyButton,
  Divider,
  Group,
  Image,
  Modal,
  Popover,
  Radio,
  Select,
  SelectProps,
  Table,
  Text,
  Textarea,
  TextInput,
  TextProps,
  Tooltip,
} from "@mantine/core";
import { Dropzone, IMAGE_MIME_TYPE } from "@mantine/dropzone";

import { Carousel } from "@mantine/carousel";

import { useForm } from "@mantine/form";
import { useDisclosure } from "@mantine/hooks";
import {
  IconEdit,
  IconEye,
  IconPhoto,
  IconPlus,
  IconReload,
  IconTrash,
  IconUpload,
  IconX,
} from "@tabler/icons-react";

import dayjs from "dayjs";
import { GridRenderCellParams } from "@mui/x-data-grid";

import { Colors, YesOrNoList } from "../../Lib/data";
import { CourseProps, PaginationProps, PlanProps } from "../../Lib/types";

import DatagridDisplay from "../../Components/DatagridDisplay";
import DisplayAlert from "../../Components/DisplayAlert";
import MegaLoader from "../../Components/MegaLoader";
import { Endpoints } from "../../Lib/endpoints";
import {
  DefaultErrorNotification,
  DefaultSuccessNotification,
  generateRandomString,
  getEllipsisFromString,
  showValidationErrors,
} from "../../Lib/methods";
import { PaginatedResponse } from "../../Lib/responses";
import {
  PerformRequest,
  UploadFiles,
  usePerformRequest,
} from "../../Lib/usePerformRequest";
import { AppContext } from "../Dashboard";

import "./styles.scss";
import { Link } from "react-router-dom";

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
    data: plans,
    reloadData: reloadPlans,
    isLoading: isLoadingPlans,
  } = usePerformRequest<PaginatedResponse<PlanProps[]>>({
    route: Endpoints.GetPlans(1, 2000).route,
    method: Endpoints.GetPlans(1, 2000).method,
  });
  const {
    data: courses,
    reloadData: reloadCourses,
    isLoading: isLoadingCourses,
  } = usePerformRequest<PaginatedResponse<PlanProps[]>>({
    route: Endpoints.GetCourses(pagination.page, pagination.limit).route,
    method: Endpoints.GetCourses(pagination.page, pagination.limit).method,
    body:
      filterForm.values.isActive !== "unspecified"
        ? {
            isActive: filterForm.values.isActive,
          }
        : {},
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
                  children={<Text>No courses found!</Text>}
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
      >
        <div className="course-modal flex-col">
          <div className="flex-row align-center width-100 justify-between">
            <div className="flex-row align-center">
              <Text tt="capitalize" c={Colors.BluePrimary} fw={500} fz={17}>
                View Course
              </Text>
            </div>
            <ActionIcon
              variant="outline"
              color={Colors.BluePrimary}
              onClick={CloseCourseModal}
            >
              <IconX color={Colors.BluePrimary} size={18} />
            </ActionIcon>
          </div>

          {viewingCourse && (
            <>
              <Table mt={20} variant="vertical" layout="fixed" withTableBorder>
                <Table.Thead>
                  <Table.Tr key={generateRandomString(12)}>
                    <Table.Th w={200}>Description</Table.Th>
                    <Table.Td>
                      <CopyButton value={viewingCourse.description}>
                        {({ copied, copy }) => (
                          <Tooltip
                            label={copied ? "Copied!" : "Copy to clipboard"}
                          >
                            <div
                              className="pointer flex-row align-center"
                              onClick={copy}
                              style={{
                                color: copied
                                  ? Colors.PurplePrimary
                                  : Colors.BluePrimary,
                                height: "100%",
                              }}
                            >
                              {getEllipsisFromString(
                                viewingCourse.description,
                                20
                              )}
                            </div>
                          </Tooltip>
                        )}
                      </CopyButton>
                    </Table.Td>
                  </Table.Tr>

                  <Table.Tr key={generateRandomString(12)}>
                    <Table.Th>Name</Table.Th>
                    <Table.Td>{viewingCourse.name}</Table.Td>
                  </Table.Tr>

                  <Table.Tr key={generateRandomString(12)}>
                    <Table.Th>Creation Date</Table.Th>
                    <Table.Td>
                      {dayjs(viewingCourse.createdAt).format(
                        "ddd, MMMM DD YYYY"
                      )}
                    </Table.Td>
                  </Table.Tr>
                </Table.Thead>
              </Table>
              <div className="flex-row width-100 align-center">
                <Link to={`/d/course/${viewingCourse.id}`}>
                  <Button mt={20} w={160} color={Colors.PurplePrimary}>
                    Course Details
                  </Button>
                </Link>
              </div>
            </>
          )}
        </div>
      </Modal>
    </Container>
  );
};

export default Courses;
