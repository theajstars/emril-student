import { Carousel } from "@mantine/carousel";
import {
  Button,
  Card,
  Container,
  Group,
  Image,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import { Grid2Props as GridProps, Grid2 as MuiGrid } from "@mui/material";
import {
  IconCheck,
  IconChevronLeft,
  IconChevronRight,
} from "@tabler/icons-react";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import MegaLoader from "../../Components/MegaLoader";
import TopNav from "../../Components/TopNav";
import { Colors } from "../../Lib/data";
import { Endpoints } from "../../Lib/endpoints";
import { NonPaginatedResponse, PaginatedResponse } from "../../Lib/responses";
import { CourseProps, PlanProps, StudentProps } from "../../Lib/types";
import { usePerformRequest } from "../../Lib/usePerformRequest";

import { useViewportSize } from "@mantine/hooks";
import "./styles.scss";

const PlansNoAuth = () => {
  const { t } = useTranslation();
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
      <div className="plans-no-auth-container">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <div className="hero-section">
            <div className="hero-content">
              <motion.h1
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                {t("home.hero.title")}
              </motion.h1>
              <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                {t("home.hero.subtitle")}
              </motion.p>
            </div>
          </div>

          <div className="plans-section">
            <Container size="lg">
              <div className="plans-grid">
                <MuiGrid {...gridProps} container spacing={3}>
                  {plans?.data?.map((plan) => (
                    <MuiGrid key={plan.id} {...gridProps}>
                      <Card className="plan-card">
                        <div className="plan-header">
                          <Title order={3}>{plan.name}</Title>
                          <div className="price">${plan.price}</div>
                          <Text size="sm" c="dimmed" mt="md">
                            {plan.description}
                          </Text>
                        </div>
                        <div className="plan-features">
                          <Stack gap="md">
                            <Group gap="sm">
                              <IconCheck
                                size={20}
                                color={Colors.PurplePrimary}
                              />
                              <Text c={Colors.PurplePrimary}>
                                {t("home.features.expertInstructors")}
                              </Text>
                            </Group>
                            <Group gap="sm">
                              <IconCheck
                                size={20}
                                color={Colors.PurplePrimary}
                              />
                              <Text c={Colors.PurplePrimary}>
                                {t("home.features.certification")}
                              </Text>
                            </Group>
                            <Group gap="sm">
                              <IconCheck
                                size={20}
                                color={Colors.PurplePrimary}
                              />
                              <Text c={Colors.PurplePrimary}>
                                24/7 {t("common.help")}
                              </Text>
                            </Group>
                            <Group gap="sm">
                              <IconCheck
                                size={20}
                                color={Colors.PurplePrimary}
                              />
                              <Text c={Colors.PurplePrimary}>
                                {t("home.features.flexibleLearning")}
                              </Text>
                            </Group>
                            <Group gap="sm">
                              <IconCheck
                                size={20}
                                color={Colors.PurplePrimary}
                              />
                              <Text c={Colors.PurplePrimary}>
                                {t("home.features.expertInstructorsDesc")}
                              </Text>
                            </Group>
                          </Stack>
                        </div>
                        <div className="plan-footer">
                          <Button
                            fullWidth
                            size="lg"
                            color={Colors.PurplePrimary}
                            variant={
                              plan.id === selectedPlan ? "filled" : "light"
                            }
                            onClick={() => {
                              setSelectedPlan(plan.id);
                              setPlanInCart(plan);
                            }}
                          >
                            {plan.id === selectedPlan
                              ? t("plans.selected")
                              : t("plans.selectPlan")}
                          </Button>
                          {/* {plan.id === selectedPlan && (
                            <Text size="sm" c="dimmed" mt="md">
                              {t("plans.viewCourses")}
                            </Text>
                          )} */}
                          {plan.id === selectedPlan &&
                            studentProfile?.data &&
                            studentProfileResponse?.status === 200 && (
                              <Button
                                fullWidth
                                size="md"
                                color={Colors.GreenPrimary}
                                variant="light"
                                mt="md"
                                onClick={() =>
                                  navigate(`/d/purchase-plan/${plan.id}`)
                                }
                              >
                                {t("plans.purchase")}
                              </Button>
                            )}
                        </div>
                      </Card>
                    </MuiGrid>
                  ))}
                </MuiGrid>
              </div>
            </Container>
          </div>

          {selectedPlan && (
            <div className="courses-section">
              <Container size="lg">
                <div className="section-header">
                  <Title order={2}>{t("courses.title")}</Title>
                  <Text>{t("courses.courseDetails")}</Text>
                </div>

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
                        height={280}
                        slideSize={width > 1200 ? "50%" : "100%"}
                        slideGap="md"
                        align="start"
                        withControls
                        withIndicators
                        loop
                      >
                        {courses?.data?.map((course) => (
                          <Carousel.Slide key={course.id}>
                            <motion.div
                              whileHover={{ scale: 1.02 }}
                              transition={{ duration: 0.2 }}
                            >
                              <Card className="course-card">
                                <div className="course-image">
                                  <Image
                                    src={
                                      course.thumbnail ||
                                      course.images[0] ||
                                      "https://placehold.co/600x400"
                                    }
                                    alt={course.name}
                                  />
                                </div>
                                <div className="course-content">
                                  <Title order={3}>{course.name}</Title>
                                  <Text
                                    size="sm"
                                    c={Colors.GrayTertiary}
                                    lineClamp={3}
                                  >
                                    {course.description}
                                  </Text>
                                </div>
                              </Card>
                            </motion.div>
                          </Carousel.Slide>
                        ))}
                      </Carousel>
                    ) : (
                      <Text c="dimmed" ta="center" py="xl">
                        {t("courses.noCourses")}
                      </Text>
                    )}
                  </>
                )}
              </Container>
            </div>
          )}
        </motion.div>
      </div>
    </>
  );
};

export default PlansNoAuth;
