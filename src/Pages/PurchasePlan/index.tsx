import React, { useState, useEffect, useContext } from "react";
import { Endpoints } from "../../Lib/endpoints";
import { useParams, useNavigate, Link } from "react-router-dom";
import {
  Text,
  Image,
  Stack,
  Group,
  Paper,
  Button,
  Container,
  Loader,
  Title,
  SimpleGrid,
  Card,
  Badge,
  Divider,
  Modal,
  Alert,
} from "@mantine/core";

import { useDisclosure } from "@mantine/hooks";

import {
  IconChevronRight,
  IconCreditCard,
  IconCheck,
  IconClock,
  IconUsers,
  IconStar,
  IconBook,
  IconMail,
  IconAlertCircle,
  IconRefresh,
} from "@tabler/icons-react";

import { useTranslation } from "react-i18next";

import {
  Colors,
  HttpErrorCodes,
  HttpErrorCodesObj,
  HttpSuccessCodes,
  HttpSuccessCodesObj,
} from "../../Lib/data";
import {
  DefaultErrorNotification,
  getCurrencySymbol,
  getEllipsisFromString,
} from "../../Lib/methods";
import { PerformRequest, usePerformRequest } from "../../Lib/usePerformRequest";
import {
  CheckoutProps,
  PlanProps,
  StudentProps,
  TransactionProps,
  CourseProps,
} from "../../Lib/types";
import { NonPaginatedResponse, PaginatedResponse } from "../../Lib/responses";
import { DefaultSuccessNotification } from "../../Lib/methods";
import StripePaymentModal from "../StripePayment";
import FlutterwavePaymentModal from "../FlutterwavePayment";
import PaymentMethodSelectionModal from "../PaymentMethodSelection";

import "./styles.scss";
import MegaLoader from "../../Components/MegaLoader";
import { AppContext } from "../Dashboard";
import { motion } from "framer-motion";

// Note: Make sure to set REACT_APP_STRIPE_PUBLISHABLE_KEY in your .env file
// Example: REACT_APP_STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_key_here
const PurchasePlan: React.FC = () => {
  const { t } = useTranslation();

  const context = useContext(AppContext);
  const { planID } = useParams();
  const navigate = useNavigate();
  const isRenewalPayment = false;
  const [stripeModalOpened, setStripeModalOpened] = useState(false);
  const [flutterwaveModalOpened, setFlutterwaveModalOpened] = useState(false);
  const [paymentMethodModalOpened, setPaymentMethodModalOpened] =
    useState(false);
  const [selectedCourse, setSelectedCourse] = useState<CourseProps | null>(
    null
  );
  const [isCourseModalOpen, setIsCourseModalOpen] = useState(false);
  const [resendVerificationLoading, setResendVerificationLoading] =
    useState(false);

  const { data: plan, isLoading: isLoadingPlan } = usePerformRequest<
    NonPaginatedResponse<PlanProps>
  >({
    method: Endpoints.GetSinglePlanDetails(planID as string).method,
    route: Endpoints.GetSinglePlanDetails(planID as string).route,
  });

  const {
    data: courses,
    isLoading: isLoadingCourses,
    reloadData: reloadCourses,
  } = usePerformRequest<PaginatedResponse<CourseProps[]>>({
    method: Endpoints.GetCourses(1, 30).method,
    route: Endpoints.GetCourses(1, 30).route,
    body: planID ? { planID } : {},
    showError: false,
  });

  useEffect(() => {
    if (planID) {
      reloadCourses();
    }
  }, [planID]);

  const [
    isPaymentLoading,
    { open: StartPaymentLoading, close: StopPaymentLoading },
  ] = useDisclosure(false);

  const {
    data: studentProfile,
    response: studentProfileResponse,
    reloadData: reloadStudentProfile,
    isLoading: isLoadingProfile,
  } = usePerformRequest<NonPaginatedResponse<StudentProps>>({
    method: Endpoints.GetStudentProfile().method,
    route: Endpoints.GetStudentProfile().route,
  });

  const ResendVerificationEmail = async () => {
    setResendVerificationLoading(true);
    const r = await PerformRequest({
      method: Endpoints.GetResendVerificationEmail().method,
      route: Endpoints.GetResendVerificationEmail().route,
      data: {
        email: context?.profile?.email,
      },
      callback: () => {
        setResendVerificationLoading(false);
      },
    });
    setResendVerificationLoading(false);
    if (r) {
      if (r.status === HttpSuccessCodesObj.Success) {
        DefaultSuccessNotification("Verification email sent successfully!");
      } else {
        DefaultErrorNotification(
          r.message ?? "Failed to send verification email"
        );
      }
    }
  };

  const handlePaymentSuccess = () => {
    DefaultSuccessNotification(t("plans.paymentSuccessful"));
    // navigate("/d/courses");
  };

  const handlePaymentError = (error: string) => {
    DefaultErrorNotification(error || t("plans.paymentError"));
  };

  const customerInfo = {
    name: studentProfile?.data?.name || "Student",
    email: studentProfile?.data?.email || "",
    phone: "", // Not available in student data
  };

  // Check if student is already enrolled in this plan
  const studentPlans: string[] = studentProfile?.data?.enrolledPlans ?? [];
  const isAlreadyEnrolled = studentPlans.includes(planID!);

  const handlePurchaseClick = () => {
    if (!studentProfile?.data) {
      DefaultErrorNotification("Please log in to purchase a plan");
      return;
    }

    // Check if student is already enrolled in this plan
    if (isAlreadyEnrolled) {
      DefaultErrorNotification("You are already enrolled in this plan!");
      return;
    }

    setPaymentMethodModalOpened(true);
  };

  const handleStripePaymentSuccess = async () => {
    StartPaymentLoading();
  };

  const handleStripePaymentError = (error: string) => {
    handlePaymentError(error);
  };

  const handleFlutterwavePaymentSuccess = async () => {
    StartPaymentLoading();
  };

  const handleFlutterwavePaymentError = (error: string) => {
    handlePaymentError(error);
  };

  const handleFlutterwavePaymentMethodId = (
    paymentMethodId: string,
    transactionDetails: any
  ) => {
    console.log("Payment Method ID received:", paymentMethodId);
    console.log("Full transaction details:", transactionDetails);

    // Here you can send the payment method ID to your backend
    // For example:
    // sendPaymentMethodIdToBackend(paymentMethodId, transactionDetails);

    // You can also store it in state or context for later use
    // setPaymentMethodId(paymentMethodId);
  };

  const handleStripeSelected = () => {
    setStripeModalOpened(true);
  };

  const handleFlutterwaveSelected = () => {
    setFlutterwaveModalOpened(true);
  };

  if (isLoadingPlan || isLoadingProfile) {
    return (
      <Container size="md" py="xl">
        <MegaLoader />
      </Container>
    );
  }

  if (!plan?.data) {
    return (
      <Container size="md" py="xl">
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "100vh",
          }}
        >
          <Text>{t("plans.title")}</Text>
        </div>
      </Container>
    );
  }

  return (
    <div className="purchase-plan-container">
      <Container size="md" py="xl">
        {/* Email Verification Alert */}
        {context?.profile && !context.profile.isEmailVerified && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            style={{ marginBottom: "2rem" }}
          >
            <Paper
              shadow="md"
              withBorder
              p="xl"
              radius="lg"
              className="email-verification-alert"
            >
              <Stack gap="lg">
                <Group gap="md" align="center">
                  <div className="verification-icon">
                    <IconMail size={24} />
                  </div>
                  <div>
                    <Title order={3} className="verification-title">
                      Email Verification Required
                    </Title>
                    <Text size="sm" c="dimmed">
                      Please verify your email address to continue with your
                      purchase
                    </Text>
                  </div>
                </Group>

                <Alert
                  icon={<IconAlertCircle size={16} />}
                  color="orange"
                  variant="light"
                  title="Verification Required"
                >
                  <Text size="sm" mb="md">
                    Your email address <strong>{context.profile.email}</strong>{" "}
                    needs to be verified before you can make a purchase. Please
                    check your inbox and click the verification link.
                  </Text>

                  <Group gap="sm">
                    <Button
                      size="sm"
                      variant="filled"
                      color="orange"
                      loading={resendVerificationLoading}
                      onClick={ResendVerificationEmail}
                      leftSection={<IconRefresh size={14} />}
                    >
                      Resend Verification Email
                    </Button>
                    <Text size="xs" c="dimmed">
                      Check your spam folder if you don't receive the email
                    </Text>
                  </Group>
                </Alert>

                <Group gap="sm" justify="center">
                  <Text size="sm" c="dimmed">
                    Already verified?
                  </Text>
                  <Button
                    variant="subtle"
                    size="sm"
                    loading={context?.isLoadingProfile}
                    onClick={() => context?.reloadProfile()}
                    leftSection={<IconRefresh size={14} />}
                  >
                    Refresh Page
                  </Button>
                </Group>
              </Stack>
            </Paper>
          </motion.div>
        )}

        {/* Enrollment Status Alert */}
        {isAlreadyEnrolled && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            style={{ marginBottom: "2rem" }}
          >
            <Paper
              shadow="md"
              withBorder
              p="xl"
              radius="lg"
              className="enrollment-status-alert"
            >
              <Stack gap="lg">
                <Group gap="md" align="center">
                  <div className="enrollment-icon">
                    <IconCheck size={24} color={Colors.GreenPrimary} />
                  </div>
                  <div>
                    <Title order={3} className="enrollment-title">
                      Already Enrolled
                    </Title>
                    <Text size="sm" c="dimmed">
                      You are already enrolled in this plan and have access to
                      all its courses
                    </Text>
                  </div>
                </Group>

                <Alert
                  icon={<IconCheck size={16} />}
                  color="green"
                  variant="light"
                  title="Active Subscription"
                >
                  <Text size="sm" mb="md">
                    You have an active subscription to{" "}
                    <strong>{plan.data.name}</strong>. You can access all
                    courses in this plan from your dashboard.
                  </Text>

                  <Group gap="sm">
                    <Button
                      size="sm"
                      variant="filled"
                      color="green"
                      onClick={() => navigate("/d/courses")}
                      leftSection={<IconBook size={14} />}
                    >
                      View My Courses
                    </Button>
                    <Text size="xs" c="dimmed">
                      Access your enrolled courses and continue learning
                    </Text>
                  </Group>
                </Alert>
              </Stack>
            </Paper>
          </motion.div>
        )}

        <Paper shadow="xs" withBorder p="xl" radius="md">
          <Stack gap="xl">
            {plan.data.thumbnail && (
              <Image
                src={plan.data.thumbnail}
                alt={plan.data.name}
                height={200}
                fit="cover"
                radius="md"
              />
            )}

            <Stack gap="md">
              <div className="flex-row align-center">
                <IconChevronRight color={Colors.PurplePrimary} />
                <Text fw={600} size="xl" c={Colors.PurplePrimary}>
                  {plan.data.name}
                </Text>
              </div>
              <Text c="dimmed">{plan.data.description}</Text>

              <Group justify="space-between" mt="xl">
                <div>
                  <Text fw={700} fz={30} c={Colors.GreenPrimary}>
                    {getCurrencySymbol(context?.currency)}
                    {plan.data.price.toLocaleString()}
                    <span
                      style={{
                        fontSize: "1rem",
                        color: "var(--mantine-color-dimmed)",
                      }}
                    >
                      {t("plans.monthly")}
                    </span>
                  </Text>
                  <Text size="sm" c="dimmed" mt={4}>
                    {t("plans.subscriptionInfo")}
                  </Text>
                  <Group gap="xs" mt={8}>
                    <Badge
                      color="blue"
                      variant="light"
                      size="sm"
                      leftSection={<IconCheck size={12} />}
                    >
                      {t("plans.autoRenewal")}
                    </Badge>
                    <Badge
                      color="green"
                      variant="light"
                      size="sm"
                      leftSection={<IconCheck size={12} />}
                    >
                      {t("plans.cancelAnytime")}
                    </Badge>
                  </Group>
                </div>
                <Link to="/form">Form</Link>
                <Button
                  size="md"
                  color={isAlreadyEnrolled ? "gray" : Colors.PurplePrimary}
                  onClick={handlePurchaseClick}
                  loading={isPaymentLoading}
                  disabled={
                    isPaymentLoading ||
                    (context?.profile && !context.profile.isEmailVerified) ||
                    isAlreadyEnrolled
                  }
                  leftSection={<IconCreditCard size={18} />}
                >
                  {context?.profile && !context.profile.isEmailVerified
                    ? "Email Verification Required"
                    : isAlreadyEnrolled
                    ? t("plans.alreadyEnrolled")
                    : t("plans.purchase")}
                </Button>
              </Group>
            </Stack>
          </Stack>
        </Paper>
      </Container>

      {/* Courses Section */}
      {courses?.data && courses.data.length > 0 && (
        <Container size="lg" py="xl">
          <div className="courses-section">
            <div className="section-header">
              <Title order={2} className="section-title">
                {t("courses.coursesInPlan")}
              </Title>
              <Text className="section-subtitle">
                Explore the courses included in this plan
              </Text>
            </div>

            {isLoadingCourses ? (
              <div className="courses-loader">
                <MegaLoader size={50} />
              </div>
            ) : (
              <SimpleGrid
                cols={{ base: 1, md: 2, lg: 3 }}
                spacing="lg"
                className="courses-grid"
              >
                {courses.data.map((course) => (
                  <Card
                    key={course.id}
                    className="course-card"
                    onClick={() => {
                      setSelectedCourse(course);
                      setIsCourseModalOpen(true);
                    }}
                    style={{ cursor: "pointer" }}
                  >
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
                      <Title order={3} className="course-title">
                        {course.name}
                      </Title>
                      <Text className="course-description">
                        {getEllipsisFromString(course.description, 120)}
                      </Text>
                      <Group gap="sm" className="course-badges">
                        <Badge
                          leftSection={<IconClock size={12} />}
                          color="blue"
                          variant="light"
                          size="sm"
                        >
                          8 weeks
                        </Badge>
                        <Badge
                          leftSection={<IconUsers size={12} />}
                          color="green"
                          variant="light"
                          size="sm"
                        >
                          1.2k
                        </Badge>
                      </Group>
                    </div>
                  </Card>
                ))}
              </SimpleGrid>
            )}
          </div>
        </Container>
      )}

      {/* Course Details Modal */}
      <Modal
        opened={isCourseModalOpen}
        onClose={() => setIsCourseModalOpen(false)}
        size="lg"
        centered
        classNames={{
          header: "course-modal-header",
          body: "course-modal-body",
          content: "course-modal-content",
        }}
      >
        {selectedCourse && (
          <div className="course-modal">
            <div className="course-modal-hero">
              <Image
                src={
                  selectedCourse.thumbnail ||
                  selectedCourse.images[0] ||
                  "https://placehold.co/800x400"
                }
                alt={selectedCourse.name}
                className="course-modal-image"
              />
              <div className="course-modal-overlay">
                <Title order={1} className="course-modal-title">
                  {selectedCourse.name}
                </Title>
                <Group gap="md" className="course-modal-badges">
                  <Badge
                    leftSection={<IconClock size={14} />}
                    color="blue"
                    variant="light"
                  >
                    8 weeks
                  </Badge>
                  <Badge
                    leftSection={<IconUsers size={14} />}
                    color="green"
                    variant="light"
                  >
                    1.2k students
                  </Badge>
                  <Badge
                    leftSection={<IconStar size={14} />}
                    color="yellow"
                    variant="light"
                  >
                    4.8 rating
                  </Badge>
                </Group>
              </div>
            </div>

            <div className="course-modal-content-wrapper">
              <div className="course-modal-description">
                <Title order={3} mb="md">
                  About This Course
                </Title>
                <Text size="lg" lineClamp={0}>
                  {selectedCourse.description}
                </Text>
              </div>

              <Divider my="xl" />

              <div className="course-modal-features">
                <Title order={3} mb="md">
                  What You'll Learn
                </Title>
                <Stack gap="md">
                  <Group gap="sm">
                    <IconCheck size={20} color={Colors.PurplePrimary} />
                    <Text>Master the fundamentals of the subject</Text>
                  </Group>
                  <Group gap="sm">
                    <IconCheck size={20} color={Colors.PurplePrimary} />
                    <Text>Build real-world projects</Text>
                  </Group>
                  <Group gap="sm">
                    <IconCheck size={20} color={Colors.PurplePrimary} />
                    <Text>Access to expert support</Text>
                  </Group>
                </Stack>
              </div>

              <Divider my="xl" />

              <div className="course-modal-subscription">
                <Title order={3} mb="md">
                  Subscription Access
                </Title>
                <Alert
                  icon={<IconCheck size={16} />}
                  color="blue"
                  variant="light"
                  title="Included in your subscription"
                >
                  <Text size="sm">
                    This course is included in your selected plan. Subscribe to
                    get unlimited access to all courses in this plan.
                  </Text>
                </Alert>
              </div>
            </div>
          </div>
        )}
      </Modal>

      {/* Stripe Payment Modal */}
      <StripePaymentModal
        opened={stripeModalOpened}
        onClose={() => setStripeModalOpened(false)}
        planDetails={plan.data}
        customerInfo={customerInfo}
        onSuccess={handleStripePaymentSuccess}
        onError={handleStripePaymentError}
      />

      {/* Flutterwave Payment Modal */}
      <FlutterwavePaymentModal
        opened={flutterwaveModalOpened}
        onClose={() => setFlutterwaveModalOpened(false)}
        planDetails={plan.data}
        customerInfo={customerInfo}
        onSuccess={handleFlutterwavePaymentSuccess}
        onError={handleFlutterwavePaymentError}
        onPaymentMethodId={handleFlutterwavePaymentMethodId}
      />

      {/* Payment Method Selection Modal */}
      <PaymentMethodSelectionModal
        opened={paymentMethodModalOpened}
        onClose={() => setPaymentMethodModalOpened(false)}
        planDetails={plan.data}
        customerInfo={customerInfo}
        onStripeSelected={handleStripeSelected}
        onFlutterwaveSelected={handleFlutterwaveSelected}
      />
    </div>
  );
};

export default PurchasePlan;
