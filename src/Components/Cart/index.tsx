import {
  Dispatch,
  SetStateAction,
  useContext,
  useEffect,
  useState,
} from "react";

import { useNavigate } from "react-router-dom";

import { Grid2 as Grid } from "@mui/material";

import {
  ActionIcon,
  Badge,
  Button,
  Divider,
  Modal,
  Paper,
  Text,
  TextInput,
} from "@mantine/core";
import { useDisclosure, useViewportSize } from "@mantine/hooks";

import { useForm } from "@mantine/form";
import {
  IconCheck,
  IconChevronDown,
  IconChevronRight,
  IconChevronUp,
  IconEdit,
} from "@tabler/icons-react";

import { motion } from "framer-motion";
import { usePaystackPayment } from "react-paystack";
import { HookConfig as PaystackHookConfig } from "react-paystack/dist/types";

import { Colors, HttpSuccessCodes } from "../../Lib/data";
import {
  DefaultErrorNotification,
  DefaultSuccessNotification,
  getDiscountedValue,
  getEllipsisFromString,
  getFinancialValueFromNumeric,
  trimString,
} from "../../Lib/methods";

import { CheckoutProps, PlanProps, TransactionProps } from "../../Lib/types";

import { Endpoints } from "../../Lib/endpoints";
import { PerformRequest } from "../../Lib/usePerformRequest";

import {
  CouponValidationResponse,
  NonPaginatedResponse,
} from "../../Lib/responses";

import { AppContext } from "../../Pages/Dashboard";

import "./styles.scss";

interface MyCartSectionProps {
  totalSaved: number;
  showCart: boolean | null;
  plan: PlanProps;
  totalAmount: number;
  hideShadow?: boolean;
  handlePaymentSuccess?: () => any;
  isRenewalPayment?: boolean;
}
const MyCartSection = ({
  totalSaved,
  showCart,
  plan,
  totalAmount,
  hideShadow,
  handlePaymentSuccess,
  isRenewalPayment,
}: MyCartSectionProps) => {
  const context = useContext(AppContext);
  const theme = context?.theme ?? "light";
  const navigate = useNavigate();

  const { width: browserCurrentWidth } = useViewportSize();
  const isSmallScreen = browserCurrentWidth < 3000000;

  const [isCartShowing, { open: OpenCart, close: CloseCart }] =
    useDisclosure(false);
  const height = isSmallScreen ? (isCartShowing ? "250px" : "120px") : "250px";

  const [
    isPaymentModalOpened,
    { open: OpenPaymentModal, close: ClosePaymentModal },
  ] = useDisclosure(false);

  const [couponVerificationStatus, setCouponVerificationStatus] = useState<
    "unset" | "verified" | "verifying" | "error" | "unverified"
  >("unset");

  const [
    isPaymentLoading,
    { open: StartPaymentLoading, close: StopPaymentLoading },
  ] = useDisclosure(false);

  const initializePayment = usePaystackPayment({} as PaystackHookConfig);
  const InitiatePayment = async () => {
    StartPaymentLoading();

    let checkoutPayloadForNewPayment: any = {
      planID: plan.id,
    };
    let checkoutPaymentForRenewals: any = {
      planID: plan.id,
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
      if (rCheckout.status === 201) {
        localStorage.setItem("checkout", rCheckout.data.data.id);
        DefaultSuccessNotification("Checkout completed");
        const { paystackReference, amount } = rCheckout.data.data;

        initializePayment({
          config: {
            // @ts-ignore
            // publicKey: process.env.REACT_APP_PAYSTACK_PUBLIC_TEST as string,
            publicKey: process.env.REACT_APP_PAYSTACK_PUBLIC_LIVE as string,
            reference: paystackReference,
            email: context?.profile?.email as string,
            amount,
          },
          onSuccess: async () => {
            StartPaymentLoading();
            DefaultSuccessNotification("Please DO NOT close this window!");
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
                DefaultErrorNotification("Could not complete payment!");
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
              if (rCreateTransaction.status === 201) {
                // navigate("/d/transactions");
              }
            }
          },
          onClose: () => {
            DefaultErrorNotification("Transaction Cancelled!");
          },
        });
      } else {
        DefaultErrorNotification("Could not create checkout!");
      }
    }
  };

  const isCheckoutAllowed = () => {
    if (context && context.profile) {
      return context.profile.isActive && context.profile.isEmailVerified;
    } else {
      return true;
    }
  };
  return (
    <>
      <motion.div
        className={`cart-container`}
        animate={{
          height: height,
          bottom: 0,
          opacity: showCart ? 1 : 0,
          display: showCart ? "block" : "none",
        }}
        initial={false}
      >
        {!isSmallScreen || isCartShowing ? (
          <Paper
            shadow={hideShadow ? undefined : "sm"}
            className={`cart-content cart-content-${theme}`}
            radius="lg"
          >
            <div className="flex-col body justify-between">
              <div className="item flex-col">
                <div className="flex-row align-start width-100 justify-between">
                  <div className="flex-col">
                    <Text
                      className="header"
                      c={
                        theme === "dark" ? Colors.White : Colors.GreenSecondary
                      }
                    >
                      Selected Plan
                    </Text>
                    <div className="flex-row align-center">
                      <IconChevronRight
                        size={14}
                        color={Colors.PurplePrimary}
                      />
                      <Text fz="sm" c={Colors.PurplePrimary}>
                        {plan.name}
                      </Text>
                    </div>
                  </div>
                  {isSmallScreen && (
                    <Button
                      variant="outline"
                      onClick={CloseCart}
                      size="sm"
                      color={Colors.PurplePrimary}
                      rightSection={<IconChevronDown />}
                    >
                      Hide
                    </Button>
                  )}
                </div>
              </div>

              <Divider my={4} />
              <div className="item flex-col">
                <Text
                  className="header"
                  mb={-5}
                  c={theme === "dark" ? Colors.White : Colors.BlackPrimary}
                >
                  Total Cost
                </Text>
                <Text className="total">
                  ₦{getFinancialValueFromNumeric(totalAmount)}
                </Text>
                <Button
                  color={Colors.PurplePrimary}
                  fw={400}
                  disabled={!isCheckoutAllowed()}
                  onClick={OpenPaymentModal}
                  h={40}
                >
                  Continue
                </Button>
              </div>
            </div>
          </Paper>
        ) : (
          <div className="cart-banner flex-row align-center justify-between">
            <div className="flex-col">
              <Text c={Colors.White}>Total Cost</Text>
              <Text c={Colors.WhiteBlueTransparent} fz={35} fw={500}>
                ₦{getFinancialValueFromNumeric(totalAmount)}
              </Text>
            </div>
            <Button
              mb={15}
              ml={20}
              size="lg"
              fz="md"
              fw={500}
              w={140}
              p={0}
              color={Colors.White}
              c={Colors.PurplePrimary}
              onClick={OpenCart}
              rightSection={<IconChevronUp />}
            >
              Show
            </Button>
          </div>
        )}
      </motion.div>
      <Modal
        zIndex={999999}
        centered
        withCloseButton={false}
        opened={isPaymentModalOpened}
        onClose={ClosePaymentModal}
        styles={{
          body: {
            padding: 0,
          },
          content: {
            borderRadius: "5px",
          },
        }}
      >
        <div className={`checkout-container checkout-${theme}`}>
          <Text
            fz={17}
            c={theme === "dark" ? Colors.White : Colors.BlackPrimary}
            mb={10}
            fw={500}
          >
            Checkout
          </Text>
          <Divider w="100%" mb={10} />

          <div className="flex-col">
            <Text
              className="header"
              c={theme === "dark" ? Colors.White : Colors.GreenSecondary}
            >
              Selected Plan
            </Text>
            <div className="flex-row align-center">
              <IconChevronRight size={14} color={Colors.PurplePrimary} />
              <Text fz="sm" c={Colors.PurplePrimary}>
                {plan?.name}
              </Text>
            </div>
          </div>

          <Text fz={15} c={Colors.BluePrimary} mt={12}>
            Total
          </Text>

          <Text fz={24} c={Colors.GreenPrimary} fw={500}>
            ₦{getFinancialValueFromNumeric(totalAmount)}
          </Text>
          <Divider w="100%" my={10} />
          {!context?.profile ? (
            <Text mb={4} fz={14.5} c={Colors.OrangePrimary} fw={600}>
              You must log in to continue!
            </Text>
          ) : (
            <>
              {!context.profile.isActive && (
                <Text mb={4} fz={14.5} c={Colors.OrangePrimary} fw={600}>
                  You must verify your email first! Check your inbox
                </Text>
              )}
            </>
          )}
          <Button
            color={
              context && context.profile
                ? Colors.GreenPrimary
                : Colors.OrangePrimary
            }
            fullWidth
            h={40}
            // DISABLE BUTTON IF USER IN ENTERING COUPON THAT HAS NOT BEEN VALIDATED
            disabled={!isCheckoutAllowed()}
            onClick={() => {
              if (context && context.profile) {
                InitiatePayment();
              } else {
                navigate("/login?cart=yes");
              }
            }}
            loading={isPaymentLoading}
          >
            {context && context.profile ? "Checkout" : "Login"}
          </Button>
        </div>
      </Modal>
    </>
  );
};

export default MyCartSection;
