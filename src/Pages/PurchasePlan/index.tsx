import React, { useState } from "react";
import { Endpoints } from "../../Lib/endpoints";
import { useParams, useNavigate } from "react-router-dom";
import {
  Text,
  Image,
  Stack,
  Group,
  Paper,
  Button,
  Container,
  Loader,
} from "@mantine/core";

import { useDisclosure } from "@mantine/hooks";

import { IconChevronRight, IconCreditCard } from "@tabler/icons-react";

import { useTranslation } from "react-i18next";

import {
  Colors,
  HttpErrorCodes,
  HttpErrorCodesObj,
  HttpSuccessCodes,
  HttpSuccessCodesObj,
} from "../../Lib/data";
import { DefaultErrorNotification } from "../../Lib/methods";
import { PerformRequest, usePerformRequest } from "../../Lib/usePerformRequest";
import {
  CheckoutProps,
  PlanProps,
  StudentProps,
  TransactionProps,
} from "../../Lib/types";
import { NonPaginatedResponse } from "../../Lib/responses";
import { DefaultSuccessNotification } from "../../Lib/methods";
import StripePaymentModal from "../StripePayment";

import "./styles.scss";

// Note: Make sure to set REACT_APP_STRIPE_PUBLISHABLE_KEY in your .env file
// Example: REACT_APP_STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_key_here
const PurchasePlan: React.FC = () => {
  const { t } = useTranslation();
  const { planID } = useParams();
  const navigate = useNavigate();
  const isRenewalPayment = false;
  const [stripeModalOpened, setStripeModalOpened] = useState(false);

  const { data: plan, isLoading: isLoadingPlan } = usePerformRequest<
    NonPaginatedResponse<PlanProps>
  >({
    method: Endpoints.GetSinglePlanDetails(planID as string).method,
    route: Endpoints.GetSinglePlanDetails(planID as string).route,
  });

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

  const handlePaymentSuccess = () => {
    DefaultSuccessNotification(t("plans.paymentSuccessful"));
    navigate("/d/courses");
  };

  const handlePaymentError = (error: string) => {
    DefaultErrorNotification(error || t("plans.paymentError"));
  };

  const handlePurchaseClick = () => {
    if (!studentProfile?.data) {
      DefaultErrorNotification("Please log in to purchase a plan");
      return;
    }
    setStripeModalOpened(true);
  };

  const handleStripePaymentSuccess = async () => {
    StartPaymentLoading();

    try {
      // Create checkout record
      let checkoutPayloadForNewPayment: any = {
        planID: plan?.data?.id,
      };

      const rCheckout = await PerformRequest<
        NonPaginatedResponse<CheckoutProps>
      >({
        method: Endpoints.GetCheckoutStudent().method,
        route: Endpoints.GetCheckoutStudent().route,
        data: checkoutPayloadForNewPayment,
        callback: () => {
          StopPaymentLoading();
        },
      });

      if (rCheckout && rCheckout.status === HttpSuccessCodesObj.Created) {
        // Create transaction record
        const rCreateTransaction = await PerformRequest<
          NonPaginatedResponse<{
            transaction: TransactionProps;
          }>
        >({
          method: Endpoints.GetStudentCreateTransctionRecord(
            `stripe_${Date.now()}`, // Generate a unique reference
            rCheckout.data.data.id
          ).method,
          route: Endpoints.GetStudentCreateTransctionRecord(
            `stripe_${Date.now()}`,
            rCheckout.data.data.id
          ).route,
          callback: () => {
            StopPaymentLoading();
          },
        });

        if (
          rCreateTransaction &&
          HttpSuccessCodes.includes(rCreateTransaction.status)
        ) {
          StopPaymentLoading();
          handlePaymentSuccess();
        } else {
          StopPaymentLoading();
          DefaultErrorNotification(t("plans.transactionError"));
        }
      } else {
        StopPaymentLoading();
        DefaultErrorNotification(t("plans.checkoutError"));
      }
    } catch (error) {
      StopPaymentLoading();
      DefaultErrorNotification(t("plans.paymentError"));
    }
  };

  const handleStripePaymentError = (error: string) => {
    handlePaymentError(error);
  };

  if (isLoadingPlan || isLoadingProfile) {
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
          <Loader size="lg" />
        </div>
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

  // Convert plan data to Stripe modal format
  const stripePlanDetails = {
    name: plan.data.name,
    price: plan.data.price,
    currency: "GBP", // You can make this dynamic based on your needs
    duration: "12 months", // Default duration since it's not in the plan data
    features: [
      "Access to all courses",
      "Live tutoring sessions",
      "Certificate upon completion",
      "24/7 support",
    ], // Default features since they're not in the plan data
    originalPrice: undefined, // Not available in plan data
    discount: undefined, // Not available in plan data
  };

  const customerInfo = {
    name: studentProfile?.data?.name || "Student",
    email: studentProfile?.data?.email || "",
    phone: "", // Not available in student data
  };

  return (
    <div className="purchase-plan-container">
      <Container size="md" py="xl">
        <Paper shadow="xs" withBorder p="xl" radius="md">
          <Stack gap="xl">
            <div className="component-header">
              <Text fw={600} size="xl">
                {t("plans.title")}
              </Text>
            </div>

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
                <Text fw={700} fz={30} c={Colors.GreenPrimary}>
                  ${plan.data.price.toLocaleString()}
                </Text>
                <Button
                  size="md"
                  color={Colors.PurplePrimary}
                  onClick={handlePurchaseClick}
                  loading={isPaymentLoading}
                  disabled={isPaymentLoading}
                  leftSection={<IconCreditCard size={18} />}
                >
                  {t("plans.purchase")}
                </Button>
              </Group>
            </Stack>
          </Stack>
        </Paper>
      </Container>

      {/* Stripe Payment Modal */}
      <StripePaymentModal
        opened={stripeModalOpened}
        onClose={() => setStripeModalOpened(false)}
        planDetails={stripePlanDetails}
        customerInfo={customerInfo}
        onSuccess={handleStripePaymentSuccess}
        onError={handleStripePaymentError}
      />
    </div>
  );
};

export default PurchasePlan;
