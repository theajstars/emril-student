import React from "react";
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

import { IconChevronRight } from "@tabler/icons-react";

import { usePaystackPayment } from "react-paystack";
import { HookConfig as PaystackHookConfig } from "react-paystack/dist/types";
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

import "./styles.scss";

const PurchasePlan: React.FC = () => {
  const { t } = useTranslation();
  const { planID } = useParams();
  const navigate = useNavigate();
  const isRenewalPayment = false;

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

  const handlePaymentSuccess = () => {
    console.log("Success active asf");
  };

  const initializePayment = usePaystackPayment({} as PaystackHookConfig);
  const {
    data: studentProfile,
    response: studentProfileResponse,
    reloadData: reloadStudentProfile,
    isLoading: isLoadingProfile,
  } = usePerformRequest<NonPaginatedResponse<StudentProps>>({
    method: Endpoints.GetStudentProfile().method,
    route: Endpoints.GetStudentProfile().route,
  });
  const InitiatePayment = async () => {
    StartPaymentLoading();

    let checkoutPayloadForNewPayment: any = {
      planID: plan?.data?.id,
    };
    let checkoutPaymentForRenewals: any = {
      planID: plan?.data?.id,
    };

    const rCheckout = await PerformRequest<NonPaginatedResponse<CheckoutProps>>(
      {
        method: isRenewalPayment
          ? Endpoints.GetCheckoutStudent().method
          : Endpoints.GetCheckoutStudent().method,
        route: isRenewalPayment
          ? Endpoints.GetCheckoutStudent().route
          : Endpoints.GetCheckoutStudent().route,
        data: isRenewalPayment
          ? checkoutPaymentForRenewals
          : checkoutPayloadForNewPayment,
        callback: () => {
          StopPaymentLoading();
        },
      }
    );
    StopPaymentLoading();
    if (rCheckout) {
      if (rCheckout.status === HttpSuccessCodesObj.Created) {
        localStorage.setItem("checkout", rCheckout.data.data.id);
        DefaultSuccessNotification(t("plans.checkoutCompleted"));
        const { paystackReference, amount } = rCheckout.data.data;

        initializePayment({
          config: {
            // @ts-ignore
            publicKey: process.env.REACT_APP_PAYSTACK_PUBLIC_TEST as string,
            // publicKey: process.env.REACT_APP_PAYSTACK_PUBLIC_LIVE as string,
            reference: paystackReference,
            email: studentProfile?.data?.email as string,
            amount,
          },
          onSuccess: async () => {
            StartPaymentLoading();
            DefaultSuccessNotification(t("plans.doNotClose"));
            const rCreateTransaction = await PerformRequest<
              NonPaginatedResponse<{
                transaction: TransactionProps;
              }>
            >({
              method: isRenewalPayment
                ? Endpoints.GetStudentCreateTransctionRecord(
                    paystackReference,
                    rCheckout.data.data.id
                  ).method
                : Endpoints.GetStudentCreateTransctionRecord(
                    paystackReference,
                    rCheckout.data.data.id
                  ).method,
              route: isRenewalPayment
                ? Endpoints.GetStudentCreateTransctionRecord(
                    paystackReference,
                    rCheckout.data.data.id
                  ).route
                : Endpoints.GetStudentCreateTransctionRecord(
                    paystackReference,
                    rCheckout.data.data.id
                  ).route,
              callback: () => {
                StopPaymentLoading();
                DefaultErrorNotification(t("plans.paymentError"));
              },
            });
            if (rCreateTransaction) {
              if (HttpSuccessCodes.includes(rCreateTransaction.status)) {
                StopPaymentLoading();
                if (handlePaymentSuccess) {
                  console.log("Success active asf");
                  handlePaymentSuccess();
                }
              }
              if (rCreateTransaction.status === HttpSuccessCodesObj.Created) {
                DefaultSuccessNotification(t("plans.checkoutCompleted"));
                navigate("/d/courses");
              }
            }
          },
          onClose: () => {
            DefaultErrorNotification(t("plans.transactionCancelled"));
          },
        });
      } else if (rCheckout.status === HttpErrorCodesObj.Conflict) {
        DefaultErrorNotification(t("plans.checkoutError"));
      } else {
        DefaultErrorNotification(t("plans.checkoutError"));
      }
    }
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
                  ₦{plan.data.price.toLocaleString()}
                </Text>
                <Button
                  size="md"
                  color={Colors.PurplePrimary}
                  onClick={InitiatePayment}
                  loading={isPaymentLoading}
                  disabled={isPaymentLoading}
                >
                  {t("plans.purchase")}
                </Button>
              </Group>
            </Stack>
          </Stack>
        </Paper>
      </Container>
    </div>
  );
};

export default PurchasePlan;
