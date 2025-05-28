import { Carousel } from "@mantine/carousel";
import {
  Badge,
  Button,
  Card,
  Container,
  Group,
  Image,
  Overlay,
  Text,
  Title,
} from "@mantine/core";
import { Grid2Props as GridProps, Grid2 as MuiGrid } from "@mui/material";
import {
  IconChevronLeft,
  IconChevronRight,
  IconLock,
} from "@tabler/icons-react";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import DisplayAlert from "../../Components/DisplayAlert";
import MegaLoader from "../../Components/MegaLoader";
import PlanCard from "../../Components/PlanCard";
import TopNav from "../../Components/TopNav";
import { Colors } from "../../Lib/data";
import { Endpoints } from "../../Lib/endpoints";
import { getEllipsisFromString } from "../../Lib/methods";
import { NonPaginatedResponse, PaginatedResponse } from "../../Lib/responses";
import { CourseProps, PlanProps, StudentProps } from "../../Lib/types";
import { usePerformRequest } from "../../Lib/usePerformRequest";

import "./styles.scss";
import { useViewportSize } from "@mantine/hooks";

const PlansNoAuth = () => {
  const navigate = useNavigate();
  const { width } = useViewportSize();
  const [duration, setDuration] = useState<"monthly" | "yearly">("monthly");
  const [selectedPlan, setSelectedPlan] = useState<string | null>("");
  const [planInCart, setPlanInCart] = useState<PlanProps | null>(null);
  const [hoveredCourse, setHoveredCourse] = useState<string | null>(null);
  const { data: plans, isLoading: isLoadingPlans } = usePerformRequest<
    PaginatedResponse<PlanProps[]>
  >({
    method: Endpoints.GetPlans(1, 30).method,
    route: Endpoints.GetPlans(1, 30).route,
  });

  const {
    data: courses,
    isLoading: isLoadingCourses,
    reloadData: reloadCourses,
  } = usePerformRequest<PaginatedResponse<CourseProps[]>>({
    method: Endpoints.GetCourses(1, 30).method,
    route: Endpoints.GetCourses(1, 30).route,
    body: selectedPlan ? { planID: selectedPlan } : {},
    showError: false,
  });

  useEffect(() => {
    if (selectedPlan) {
      // Reload courses when a plan is selected
      reloadCourses();
    }
  }, [selectedPlan]);

  const {
    data: studentProfile,
    response: studentProfileResponse,
    reloadData: reloadStudentProfile,
    isLoading: isLoadingProfile,
  } = usePerformRequest<NonPaginatedResponse<StudentProps>>({
    method: Endpoints.GetStudentProfile().method,
    route: Endpoints.GetStudentProfile().route,
  });

  const gridProps: GridProps = {
    size: {
      xs: 12,
      sm: 6,
      md: 4,
      lg: 4,
      xl: 3,
    },
  };

  return (
    <>
      <TopNav />
      <div style={{ marginTop: "80px" }} className="plans-no-auth-container">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <Container size="lg">
            <Title order={2} mb={5} c={Colors.PurplePrimary}>
              Choose Your Plan
            </Title>

            {plans && plans.data && plans.data.length > 0 && (
              <>
                <div className="plans-grid width-100">
                  <MuiGrid {...gridProps} container spacing={3}>
                    {plans?.data?.map((plan) => (
                      <MuiGrid key={plan.id} {...gridProps}>
                        <PlanCard
                          key={plan.id}
                          plan={plan}
                          duration={duration}
                          isSelected={plan.id === selectedPlan}
                          onSelect={() => {
                            setSelectedPlan(plan.id);
                            setPlanInCart(plan);
                          }}
                        />
                      </MuiGrid>
                    ))}
                  </MuiGrid>
                </div>
                {/* Mobile View, USE MANTINE CAROUSEL */}
                {/* CUSTOM CONTROLS AT THE BOTTOM */}
                <Carousel
                  className="plans-carousel"
                  classNames={{
                    controls: "plans-carousel-controls",
                    control: "plans-carousel-control",
                    indicator: "plans-carousel-indicator",
                    indicators: "plans-carousel-indicators",
                  }}
                  nextControlIcon={
                    <IconChevronRight
                      className="plans-carousel-indicator-icon"
                      size={20}
                    />
                  }
                  previousControlIcon={
                    <IconChevronLeft
                      className="plans-carousel-indicator-icon"
                      size={20}
                    />
                  }
                  height={300}
                  slideSize="100%"
                  slideGap="md"
                  align="start"
                >
                  {plans?.data?.map((plan) => (
                    <Carousel.Slide key={plan.id}>
                      <PlanCard
                        plan={plan}
                        duration={duration}
                        isSelected={plan.id === selectedPlan}
                        onSelect={() => {
                          setSelectedPlan(plan.id);
                          setPlanInCart(plan);
                        }}
                      />
                    </Carousel.Slide>
                  ))}
                </Carousel>
              </>
            )}

            {selectedPlan && (
              <div style={{ marginTop: "80px" }}>
                <Title order={2} mb={20} c={Colors.PurplePrimary}>
                  Available Courses
                </Title>

                {isLoadingCourses ? (
                  <MegaLoader size={50} />
                ) : (
                  <>
                    {courses?.data?.length && courses?.data?.length > 0 ? (
                      <Carousel
                        classNames={{
                          controls: "plans-carousel-controls",
                          control: "plans-carousel-control",
                          indicator: "plans-carousel-indicator",
                          indicators: "plans-carousel-indicators",
                        }}
                        nextControlIcon={
                          <IconChevronRight
                            className="plans-carousel-indicator-icon"
                            size={20}
                          />
                        }
                        previousControlIcon={
                          <IconChevronLeft
                            className="plans-carousel-indicator-icon"
                            size={20}
                          />
                        }
                        height={300}
                        slideSize={width > 768 ? "33%" : "100%"}
                        slideGap="md"
                        align="start"
                      >
                        {courses?.data?.map((course) => (
                          <Carousel.Slide key={course.id}>
                            <motion.div
                              whileHover={{ scale: 1.02 }}
                              transition={{ duration: 0.2 }}
                            >
                              <Card
                                shadow="sm"
                                padding="lg"
                                radius="md"
                                style={{ position: "relative" }}
                                onMouseEnter={() => setHoveredCourse(course.id)}
                                onMouseLeave={() => setHoveredCourse(null)}
                              >
                                <Card.Section>
                                  <Image
                                    src={
                                      course.thumbnail ||
                                      course.images[0] ||
                                      "https://placehold.co/600x400"
                                    }
                                    height={160}
                                    alt={course.name}
                                  />
                                  {hoveredCourse === course.id && (
                                    <Overlay
                                      color="#000"
                                      backgroundOpacity={0.6}
                                      center
                                    >
                                      <Button
                                        variant="white"
                                        color="dark"
                                        leftSection={<IconLock size={16} />}
                                      >
                                        Unlock Course
                                      </Button>
                                    </Overlay>
                                  )}
                                </Card.Section>

                                <Group justify="space-between" mt="md" mb="xs">
                                  <Text fw={500} lineClamp={2}>
                                    {course.name}
                                  </Text>
                                </Group>

                                <Text
                                  size="sm"
                                  c="dimmed"
                                  mb="sm"
                                  lineClamp={2}
                                  style={{
                                    height: "50px",
                                  }}
                                >
                                  {getEllipsisFromString(
                                    course.description,
                                    64
                                  )}
                                </Text>

                                <Group gap={8} mb="md">
                                  <Badge color="green" variant="light">
                                    {course.isActive ? "Active" : "Inactive"}
                                  </Badge>
                                </Group>

                                <Button
                                  variant="light"
                                  color={Colors.PurplePrimary}
                                  fullWidth
                                  mt="md"
                                  radius="md"
                                >
                                  View Course
                                </Button>
                              </Card>
                            </motion.div>
                          </Carousel.Slide>
                        ))}
                      </Carousel>
                    ) : (
                      <DisplayAlert
                        title="No Courses Found"
                        children={
                          <Text>
                            There are currently no courses available for this
                            plan!
                          </Text>
                        }
                      />
                    )}
                  </>
                )}
              </div>
            )}
          </Container>
        </motion.div>
      </div>
    </>
  );
};

export default PlansNoAuth;
