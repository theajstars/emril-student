import {
  ActionIcon,
  Alert,
  Card,
  Container,
  Divider,
  Group,
  Loader,
  Modal,
  Paper,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import {
  IconAlertCircle,
  IconBrandFlutter,
  IconCheck,
  IconShield,
  IconX,
} from "@tabler/icons-react";
import React, { useContext, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { FlutterWaveButton, closePaymentModal } from "flutterwave-react-v3";
import MegaLoader from "../../Components/MegaLoader";
import { DefaultSuccessNotification } from "../../Lib/methods";
import { PlanProps } from "../../Lib/types";
import { AppContext } from "../Dashboard";
import { useCountryDetection } from "../../Hooks";
import "./styles.scss";

interface FlutterwavePaymentModalProps {
  opened: boolean;
  onClose: () => void;
  planDetails?: PlanProps;
  customerInfo?: {
    name: string;
    email: string;
    phone?: string;
  };
  onSuccess?: () => void;
  onError?: (error: string) => void;
  onPaymentMethodId?: (
    paymentMethodId: string,
    transactionDetails: any
  ) => void;
}

const FlutterwavePaymentModal: React.FC<FlutterwavePaymentModalProps> = ({
  opened,
  onClose,
  planDetails,
  customerInfo,
  onSuccess,
  onError,
  onPaymentMethodId,
}) => {
  const { t } = useTranslation();

  const [paymentStatus, setPaymentStatus] = useState<
    "idle" | "processing" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const context = useContext(AppContext);
  const { country } = useCountryDetection();

  const handleSuccess = () => {
    setPaymentStatus("success");
    DefaultSuccessNotification("Payment successful!");
    onSuccess?.();
  };

  const handleError = (error: string) => {
    setPaymentStatus("error");
    setErrorMessage(error);
    onError?.(error);
  };

  const handleClose = () => {
    setPaymentStatus("idle");
    setErrorMessage("");
    onClose();
  };

  const processPaymentMethodId = (response: any) => {
    console.log("=== FLUTTERWAVE RESPONSE DEBUG ===");
    console.log("Full response object:", response);
    console.log("Response keys:", Object.keys(response));
    console.log("Response type:", typeof response);

    // Try different possible fields for payment method ID
    const possiblePaymentMethodFields = [
      "payment_type",
      "payment_method",
      "channel",
      "payment_channel",
      "payment_option",
      "method",
      "type",
      "card_type",
      "bank",
      "processor_response",
      "processor_response_code",
      "processor_response_text",
    ];

    console.log("Checking possible payment method fields:");
    possiblePaymentMethodFields.forEach((field) => {
      if (response[field]) {
        console.log(`${field}:`, response[field]);
      }
    });

    // Also check nested objects
    if (response.meta) {
      console.log("Meta object:", response.meta);
    }
    if (response.data) {
      console.log("Data object:", response.data);
    }
    if (response.customer) {
      console.log("Customer object:", response.customer);
    }

    // Extract payment method ID from the response
    const paymentMethodId =
      response.payment_type ||
      response.payment_method ||
      response.channel ||
      response.payment_channel ||
      response.payment_option ||
      response.method ||
      response.type ||
      "unknown";

    // Extract other useful transaction details
    const transactionDetails = {
      transactionId: response.id || response.transaction_id || response.tx_ref,
      paymentMethodId,
      amount: response.amount,
      currency: response.currency,
      status: response.status,
      customer: response.customer,
      meta: response.meta,
      flw_ref: response.flw_ref,
      reference: response.reference,
      fullResponse: response, // Include full response for debugging
    };

    console.log("=== EXTRACTED PAYMENT METHOD ID ===");
    console.log("Payment Method ID:", paymentMethodId);
    console.log("Transaction Details:", transactionDetails);
    console.log("=== END DEBUG ===");

    // Call the optional callback if provided
    if (onPaymentMethodId) {
      onPaymentMethodId(paymentMethodId, transactionDetails);
    }

    return { paymentMethodId, transactionDetails };
  };

  const handlePaymentSuccess = (response: any) => {
    console.log("=== FLUTTERWAVE PAYMENT SUCCESS ===");
    console.log("Raw response:", response);
    console.log("Response status:", response.status);

    if (response.status === "successful") {
      console.log("Payment was successful!");

      // Process payment method ID
      const { paymentMethodId, transactionDetails } =
        processPaymentMethodId(response);

      handleSuccess();
    } else {
      console.log("Payment was NOT successful. Status:", response.status);
      handleError("Payment was not successful");
    }
  };

  const handlePaymentClose = () => {
    setPaymentStatus("idle");
    setIsLoading(false);
  };

  const config = {
    public_key:
      process.env.REACT_APP_FLUTTERWAVE_PUBLIC_KEY_TEST ||
      "FLWPUBK_TEST-xxxxxxxxxxxxxxxxxxxxx-X",
    tx_ref: `EMRIL_${Date.now()}`,
    amount: planDetails?.price || 0,
    currency: country === "Nigeria" ? "NGN" : "USD",
    payment_options: "card,mobilemoney,ussd",
    customer: {
      email: customerInfo?.email || "",
      name: customerInfo?.name || "",
      phone_number: customerInfo?.phone || "",
    },
    customizations: {
      title: "Emril Academy",
      description: `Subscription to ${planDetails?.name || "Plan"}`,
      logo: "https://your-logo-url.com/logo.png",
    },
    meta: {
      plan_id: planDetails?.id || "",
      plan_name: planDetails?.name || "",
    },
  };

  // Format currency based on detected country
  const formatCurrency = (amount: number) => {
    const currency = country === "Nigeria" ? "NGN" : "USD";
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: currency,
    }).format(amount);
  };

  useEffect(() => {
    if (!opened) {
      closePaymentModal();
    }
  }, [opened]);

  return (
    <>
      {context && context.profile ? (
        <Modal
          opened={opened}
          onClose={handleClose}
          size="md"
          centered
          withCloseButton={false}
          className="flutterwave-payment-modal"
          overlayProps={{
            blur: 2,
            opacity: 0.6,
          }}
        >
          <Container size="sm" py="xl">
            {/* Header */}
            <Group justify="space-between" align="center" mb="xl">
              <Group gap="sm">
                <IconBrandFlutter size={24} color="#f5a623" />
                <div>
                  <Title order={3}>Flutterwave Payment</Title>
                  <Text c="dimmed" size="sm">
                    Secure payment powered by Flutterwave
                  </Text>
                </div>
              </Group>
              <ActionIcon
                variant="subtle"
                size="lg"
                onClick={handleClose}
                className="close-button"
              >
                <IconX size={20} />
              </ActionIcon>
            </Group>

            {/* Flutterwave Payment Button */}
            {/* Payment Details */}
            <Paper withBorder radius="md" p="lg" mb="xl">
              <Stack gap="sm">
                <Group justify="space-between">
                  <Text fw={500} size="sm" c="dimmed">
                    Plan
                  </Text>
                  <Text fw={600}>{planDetails?.name}</Text>
                </Group>

                <Divider />

                <Group justify="space-between">
                  <Text fw={500} size="sm" c="dimmed">
                    Billing Cycle
                  </Text>
                  <Text fw={600}>Monthly</Text>
                </Group>

                <Divider />

                <Group justify="space-between" align="center">
                  <Text fw={700} size="lg">
                    Total Amount
                  </Text>
                  <Text
                    fw={700}
                    size="xl"
                    style={{
                      background: "linear-gradient(45deg, #f5a623, #f7b84d)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                    }}
                  >
                    {formatCurrency(planDetails?.price || 0)}
                  </Text>
                </Group>
              </Stack>
            </Paper>

            <div className="flutterwave-button-container">
              <FlutterWaveButton
                {...config}
                callback={handlePaymentSuccess}
                onClose={handlePaymentClose}
                className="flutterwave-pay-button"
              >
                Pay with Flutterwave
              </FlutterWaveButton>
            </div>

            {/* Error Alert */}
            {paymentStatus === "error" && (
              <Alert
                icon={<IconAlertCircle size="1rem" />}
                title="Payment Failed"
                color="red"
                mt="md"
                withCloseButton
                onClose={() => setPaymentStatus("idle")}
              >
                {errorMessage}
              </Alert>
            )}

            {/* Success Alert */}
            {paymentStatus === "success" && (
              <Alert
                icon={<IconCheck size="1rem" />}
                title="Payment Successful"
                color="green"
                mt="md"
              >
                Your payment has been processed successfully. Redirecting to
                courses...
              </Alert>
            )}
          </Container>
        </Modal>
      ) : (
        <MegaLoader />
      )}
    </>
  );
};

export default FlutterwavePaymentModal;
