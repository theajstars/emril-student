import React, { useContext, useState, useEffect } from "react";
import {
  Modal,
  Container,
  Title,
  Text,
  Stack,
  Button,
  Group,
  ActionIcon,
  Box,
  Card,
  Divider,
  Alert,
  Loader,
  TextInput,
  Select,
  Checkbox,
} from "@mantine/core";
import {
  IconX,
  IconCreditCard,
  IconLock,
  IconShield,
  IconCheck,
  IconAlertCircle,
  IconBrandFlutter,
  IconMail,
  IconPhone,
  IconMapPin,
  IconBuilding,
} from "@tabler/icons-react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import "./styles.scss";
import {
  DefaultErrorNotification,
  DefaultSuccessNotification,
} from "../../Lib/methods";
import { PerformRequest } from "../../Lib/usePerformRequest";
import { Endpoints } from "../../Lib/endpoints";
import { PlanProps, StudentProps } from "../../Lib/types";
import { AppContext } from "../Dashboard";
import MegaLoader from "../../Components/MegaLoader";
import { useNavigate } from "react-router-dom";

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
}

const FlutterwavePaymentModal: React.FC<FlutterwavePaymentModalProps> = ({
  opened,
  onClose,
  planDetails,
  customerInfo,
  onSuccess,
  onError,
}) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [paymentStatus, setPaymentStatus] = useState<
    "idle" | "processing" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const context = useContext(AppContext);

  const handleSuccess = () => {
    setPaymentStatus("success");
    DefaultSuccessNotification("Payment successful!");
    onSuccess?.();
    setTimeout(() => {
      navigate("/d/courses");
    }, 2000);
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

  const initializeFlutterwavePayment = async () => {
    if (!planDetails || !customerInfo) return;

    setIsLoading(true);
    setPaymentStatus("processing");

    try {
      // Initialize Flutterwave payment
      const paymentData = {
        tx_ref: `EMRIL_${Date.now()}`,
        amount: planDetails.price,
        currency: "USD",
        redirect_url: window.location.origin + "/d/courses",
        customer: {
          email: customerInfo.email,
          name: customerInfo.name,
          phone_number: customerInfo.phone || "",
        },
        customizations: {
          title: "Emril Academy",
          description: `Subscription to ${planDetails.name}`,
          logo: "https://your-logo-url.com/logo.png",
        },
        meta: {
          plan_id: planDetails.id,
          plan_name: planDetails.name,
        },
      };

      // Load Flutterwave script dynamically
      const script = document.createElement("script");
      script.src = "https://checkout.flutterwave.com/v3.js";
      script.async = true;
      document.head.appendChild(script);

      script.onload = () => {
        // @ts-ignore - Flutterwave is loaded globally
        if (window.FlutterwaveCheckout) {
          // @ts-ignore
          window.FlutterwaveCheckout({
            ...paymentData,
            callback: function (response: any) {
              if (response.status === "successful") {
                handleSuccess();
              } else {
                handleError("Payment was not successful");
              }
            },
            onClose: function () {
              setPaymentStatus("idle");
              setIsLoading(false);
            },
          });
        } else {
          handleError("Flutterwave failed to load");
        }
      };

      script.onerror = () => {
        handleError("Failed to load Flutterwave");
      };
    } catch (error) {
      handleError("Payment initialization failed");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (opened && planDetails && customerInfo) {
      initializeFlutterwavePayment();
    }
  }, [opened, planDetails, customerInfo]);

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

            {/* Security Badge */}
            <Alert
              icon={<IconShield size="1rem" />}
              title="Secure Payment"
              color="green"
              mb="xl"
              className="security-alert"
            >
              Your payment information is encrypted and secure.
            </Alert>

            {/* Payment Details */}
            {planDetails && (
              <Card shadow="sm" p="lg" radius="md" withBorder mb="xl">
                <Stack gap="md">
                  <Group justify="space-between">
                    <Text fw={600}>Plan:</Text>
                    <Text>{planDetails.name}</Text>
                  </Group>
                  <Group justify="space-between">
                    <Text fw={600}>Amount:</Text>
                    <Text fw={700} size="lg" c="green">
                      ${planDetails.price.toLocaleString()}/month
                    </Text>
                  </Group>
                  <Group justify="space-between">
                    <Text fw={600}>Customer:</Text>
                    <Text>{customerInfo?.name}</Text>
                  </Group>
                  <Group justify="space-between">
                    <Text fw={600}>Email:</Text>
                    <Text>{customerInfo?.email}</Text>
                  </Group>
                </Stack>
              </Card>
            )}

            {/* Loading State */}
            {isLoading && (
              <Stack align="center" gap="md">
                <Loader size="lg" color="yellow" />
                <Text>Initializing payment...</Text>
              </Stack>
            )}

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
