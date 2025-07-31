import React, { useState } from "react";
import {
  Modal,
  Container,
  Title,
  Text,
  Stack,
  Button,
  Group,
  ActionIcon,
  Card,
  Alert,
  Divider,
} from "@mantine/core";
import {
  IconX,
  IconCreditCard,
  IconShield,
  IconCheck,
  IconBrandStripe,
  IconBrandFlutter,
} from "@tabler/icons-react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import "./styles.scss";
import { PlanProps } from "../../Lib/types";
import { Colors } from "../../Lib/data";

interface PaymentMethodSelectionModalProps {
  opened: boolean;
  onClose: () => void;
  planDetails?: PlanProps;
  customerInfo?: {
    name: string;
    email: string;
    phone?: string;
  };
  onStripeSelected?: () => void;
  onFlutterwaveSelected?: () => void;
}

const PaymentMethodSelectionModal: React.FC<
  PaymentMethodSelectionModalProps
> = ({
  opened,
  onClose,
  planDetails,
  customerInfo,
  onStripeSelected,
  onFlutterwaveSelected,
}) => {
  const { t } = useTranslation();
  const [selectedMethod, setSelectedMethod] = useState<
    "stripe" | "flutterwave" | null
  >(null);

  const handleMethodSelect = (method: "stripe" | "flutterwave") => {
    setSelectedMethod(method);
  };

  const handleContinue = () => {
    if (selectedMethod === "stripe") {
      onStripeSelected?.();
    } else if (selectedMethod === "flutterwave") {
      onFlutterwaveSelected?.();
    }
    onClose();
  };

  const handleClose = () => {
    setSelectedMethod(null);
    onClose();
  };

  return (
    <Modal
      opened={opened}
      onClose={handleClose}
      size="lg"
      centered
      withCloseButton={false}
      className="payment-method-selection-modal"
      overlayProps={{
        blur: 2,
        opacity: 0.6,
      }}
    >
      <Container size="sm" py="xl">
        {/* Header */}
        <Group justify="space-between" align="center" mb="xl">
          <div>
            <Title order={3}>{t("plans.choosePaymentMethod")}</Title>
            <Text c="dimmed" size="sm">
              {t("plans.selectPaymentProvider")}
            </Text>
          </div>
          <ActionIcon
            variant="subtle"
            size="lg"
            onClick={handleClose}
            className="close-button"
          >
            <IconX size={20} />
          </ActionIcon>
        </Group>

        {/* Payment Methods */}
        <Stack gap="md" mb="xl">
          <Title order={4} mb="md">
            Select Payment Method
          </Title>

          {/* Stripe Option */}
          <div className="flex-row align-center justify-between width-100">
            <motion.div
              style={{
                width: "48%",
              }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Card
                shadow="sm"
                p="lg"
                radius="md"
                withBorder
                className={`payment-method-card ${
                  selectedMethod === "stripe" ? "selected" : ""
                }`}
                onClick={() => handleMethodSelect("stripe")}
                style={{ cursor: "pointer" }}
              >
                <Group justify="space-between" align="center">
                  <Group gap="md">
                    <IconBrandStripe size={32} color="#6772e5" />
                    <div>
                      <Text fw={600} size="lg">
                        {t("plans.stripe")}
                      </Text>
                      <Text size="sm" c="dimmed">
                        {t("plans.stripeDescription")}
                      </Text>
                    </div>
                  </Group>
                  {selectedMethod === "stripe" && (
                    <IconCheck size={20} color={Colors.GreenPrimary} />
                  )}
                </Group>
              </Card>
            </motion.div>

            {/* Flutterwave Option */}
            <motion.div
              style={{
                width: "48%",
              }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Card
                shadow="sm"
                p="lg"
                radius="md"
                withBorder
                className={`payment-method-card ${
                  selectedMethod === "flutterwave" ? "selected" : ""
                }`}
                onClick={() => handleMethodSelect("flutterwave")}
                style={{ cursor: "pointer" }}
              >
                <Group justify="space-between" align="center">
                  <Group gap="md">
                    <IconBrandFlutter size={32} color="#f5a623" />
                    <div>
                      <Text fw={600} size="lg">
                        {t("plans.flutterwave")}
                      </Text>
                      <Text size="sm" c="dimmed">
                        {t("plans.flutterwaveDescription")}
                      </Text>
                    </div>
                  </Group>
                  {selectedMethod === "flutterwave" && (
                    <IconCheck size={20} color={Colors.GreenPrimary} />
                  )}
                </Group>
              </Card>
            </motion.div>
          </div>
        </Stack>

        {/* Continue Button */}
        <Button
          fullWidth
          size="lg"
          disabled={!selectedMethod}
          onClick={handleContinue}
          className="continue-button"
        >
          {selectedMethod === "stripe"
            ? t("plans.continueWithStripe")
            : selectedMethod === "flutterwave"
            ? t("plans.continueWithFlutterwave")
            : t("plans.continueWithPayment")}
        </Button>
      </Container>
    </Modal>
  );
};

export default PaymentMethodSelectionModal;
