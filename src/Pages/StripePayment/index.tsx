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
  IconBrandStripe,
  IconMail,
  IconPhone,
  IconMapPin,
  IconBuilding,
} from "@tabler/icons-react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { loadStripe } from "@stripe/stripe-js";
import {
  Elements,
  CardElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import "./styles.scss";
import {
  DefaultErrorNotification,
  DefaultSuccessNotification,
} from "../../Lib/methods";

// Initialize Stripe (replace with your publishable key)
const stripePromise = loadStripe(
  process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY || "pk_test_your_key_here"
);

interface StripePaymentModalProps {
  opened: boolean;
  onClose: () => void;
  planDetails?: {
    name: string;
    price: number;
    currency: string;
    duration: string;
    features: string[];
    originalPrice?: number;
    discount?: number;
  };
  customerInfo?: {
    name: string;
    email: string;
    phone?: string;
  };
  onSuccess?: () => void;
  onError?: (error: string) => void;
}

const CARD_ELEMENT_OPTIONS = {
  style: {
    base: {
      fontSize: "16px",
      color: "#424770",
      "::placeholder": {
        color: "#aab7c4",
      },
      backgroundColor: "transparent",
    },
    invalid: {
      color: "#9e2146",
    },
  },
};

const CheckoutForm: React.FC<{
  onSuccess: () => void;
  onError: (error: string) => void;
  planDetails: any;
  customerInfo: any;
  onClose: () => void;
}> = ({ onSuccess, onError, planDetails, customerInfo, onClose }) => {
  const stripe = useStripe();
  const elements = useElements();
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const [billingInfo, setBillingInfo] = useState({
    firstName: customerInfo?.name?.split(" ")[0] || "",
    lastName: customerInfo?.name?.split(" ").slice(1).join(" ") || "",
    email: customerInfo?.email || "",
    phone: customerInfo?.phone || "",
    address: "",
    city: "",
    country: "",
    postalCode: "",
  });
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    if (!agreedToTerms) {
      onError("Please agree to the terms and conditions");
      return;
    }

    setLoading(true);

    try {
      // Create payment method
      const cardElement = elements.getElement(CardElement);
      if (!cardElement) {
        throw new Error("Card element not found");
      }

      const { error, paymentMethod } = await stripe.createPaymentMethod({
        type: "card",
        card: cardElement,
        billing_details: {
          name: `${billingInfo.firstName} ${billingInfo.lastName}`,
          email: billingInfo.email,
          phone: billingInfo.phone,
          address: {
            line1: billingInfo.address,
            city: billingInfo.city,
            country: billingInfo.country,
            postal_code: billingInfo.postalCode,
          },
        },
      });

      if (error) {
        throw new Error(error.message);
      } else {
        DefaultSuccessNotification("Payment successful", paymentMethod?.id);
      }

      // Simulate payment processing
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Call the success callback
      onSuccess();
    } catch (error: any) {
      onError(error.message || "Payment failed");
    } finally {
      setLoading(false);
    }
  };

  const calculateTotal = () => {
    const subtotal = planDetails.price;
    const discount = planDetails.discount
      ? (subtotal * planDetails.discount) / 100
      : 0;
    const tax = (subtotal - discount) * 0.2; // 20% tax
    return {
      subtotal,
      discount,
      tax,
      total: subtotal - discount + tax,
    };
  };

  const totals = calculateTotal();

  return (
    <form onSubmit={handleSubmit}>
      <Stack gap="lg">
        {/* Order Summary */}
        <Card withBorder p="md" radius="md" className="order-summary">
          <Group justify="space-between" mb="xs">
            <Text fw={600}>{planDetails.name}</Text>
            <Text fw={600}>
              {planDetails.currency} {planDetails.price}
            </Text>
          </Group>

          {planDetails.discount && (
            <Group justify="space-between" mb="xs">
              <Text size="sm" c="green">
                Discount ({planDetails.discount}%)
              </Text>
              <Text size="sm" c="green" fw={600}>
                -{planDetails.currency} {totals.discount.toFixed(2)}
              </Text>
            </Group>
          )}

          <Group justify="space-between" mb="xs">
            <Text size="sm">Tax (20%)</Text>
            <Text size="sm" fw={600}>
              {planDetails.currency} {totals.tax.toFixed(2)}
            </Text>
          </Group>

          <Divider my="sm" />

          <Group justify="space-between">
            <Text fw={700} size="lg">
              Total
            </Text>
            <Text fw={700} size="lg" c="violet">
              {planDetails.currency} {totals.total.toFixed(2)}
            </Text>
          </Group>
        </Card>

        {/* Billing Information */}
        <Stack gap="md">
          <Title order={4}>Billing Information</Title>

          <Group gap="md">
            <TextInput
              label="First Name"
              placeholder="John"
              value={billingInfo.firstName}
              onChange={(e) =>
                setBillingInfo({ ...billingInfo, firstName: e.target.value })
              }
              required
              style={{ flex: 1 }}
            />
            <TextInput
              label="Last Name"
              placeholder="Doe"
              value={billingInfo.lastName}
              onChange={(e) =>
                setBillingInfo({ ...billingInfo, lastName: e.target.value })
              }
              required
              style={{ flex: 1 }}
            />
          </Group>

          <TextInput
            label="Email Address"
            placeholder="john.doe@example.com"
            value={billingInfo.email}
            onChange={(e) =>
              setBillingInfo({ ...billingInfo, email: e.target.value })
            }
            leftSection={<IconMail size={16} />}
            required
          />

          <TextInput
            label="Phone Number"
            placeholder="+44 7849 389090"
            value={billingInfo.phone}
            onChange={(e) =>
              setBillingInfo({ ...billingInfo, phone: e.target.value })
            }
            leftSection={<IconPhone size={16} />}
          />

          <TextInput
            label="Address"
            placeholder="123 Main Street"
            value={billingInfo.address}
            onChange={(e) =>
              setBillingInfo({ ...billingInfo, address: e.target.value })
            }
            leftSection={<IconMapPin size={16} />}
            required
          />

          <Group gap="md">
            <TextInput
              label="City"
              placeholder="London"
              value={billingInfo.city}
              onChange={(e) =>
                setBillingInfo({ ...billingInfo, city: e.target.value })
              }
              required
              style={{ flex: 1 }}
            />
            <TextInput
              label="Postal Code"
              placeholder="SW1A 1AA"
              value={billingInfo.postalCode}
              onChange={(e) =>
                setBillingInfo({ ...billingInfo, postalCode: e.target.value })
              }
              required
              style={{ flex: 1 }}
            />
          </Group>

          <Select
            label="Country"
            placeholder="Select your country"
            value={billingInfo.country}
            onChange={(value) =>
              setBillingInfo({ ...billingInfo, country: value || "" })
            }
            data={[
              { value: "GB", label: "United Kingdom" },
              { value: "US", label: "United States" },
              { value: "CA", label: "Canada" },
              { value: "AU", label: "Australia" },
              { value: "DE", label: "Germany" },
              { value: "FR", label: "France" },
            ]}
            required
          />
        </Stack>

        {/* Payment Method */}
        <Stack gap="md">
          <Title order={4}>Payment Method</Title>

          <Card withBorder p="md" radius="md" className="payment-card">
            <Group gap="sm" mb="md">
              <IconBrandStripe size={20} color="#6772e5" />
              <Text fw={600}>Credit or Debit Card</Text>
            </Group>

            <Box className="card-element-container">
              <CardElement options={CARD_ELEMENT_OPTIONS} />
            </Box>
          </Card>
        </Stack>

        {/* Terms */}
        <Checkbox
          label="I agree to the Terms of Service and Privacy Policy"
          checked={agreedToTerms}
          onChange={(event) => setAgreedToTerms(event.currentTarget.checked)}
          required
        />

        {/* Submit Button */}
        <Button
          type="submit"
          loading={loading}
          disabled={!agreedToTerms}
          size="lg"
          fullWidth
          className="pay-button"
        >
          {loading
            ? "Processing..."
            : `Pay ${planDetails.currency} ${totals.total.toFixed(2)}`}
        </Button>
      </Stack>
    </form>
  );
};

const StripePaymentModal: React.FC<StripePaymentModalProps> = ({
  opened,
  onClose,
  planDetails = {
    name: "Premium Plan",
    price: 299,
    currency: "GBP",
    duration: "12 months",
    features: [
      "Access to all courses",
      "Live tutoring sessions",
      "Certificate upon completion",
      "24/7 support",
    ],
    originalPrice: 399,
    discount: 25,
  },
  customerInfo = {
    name: "John Doe",
    email: "john.doe@example.com",
    phone: "+44 7849 389090",
  },
  onSuccess,
  onError,
}) => {
  const { t } = useTranslation();
  const [paymentStatus, setPaymentStatus] = useState<
    "idle" | "processing" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSuccess = () => {
    setPaymentStatus("success");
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

  return (
    <Modal
      opened={opened}
      onClose={handleClose}
      size="md"
      centered
      withCloseButton={false}
      className="stripe-payment-modal"
      overlayProps={{
        blur: 2,
        opacity: 0.6,
      }}
    >
      <Container size="sm" py="xl">
        {/* Header */}
        <Group justify="space-between" align="center" mb="xl">
          <Group gap="sm">
            <IconBrandStripe size={24} color="#6772e5" />
            <div>
              <Title order={3}>Checkout</Title>
              <Text c="dimmed" size="sm">
                Secure payment powered by Stripe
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

        {/* Main Content */}
        <Elements stripe={stripePromise}>
          <CheckoutForm
            onSuccess={onSuccess || (() => {})}
            onError={onError || ((error: string) => {})}
            planDetails={planDetails}
            customerInfo={customerInfo}
            onClose={handleClose}
          />
        </Elements>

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
      </Container>
    </Modal>
  );
};

export default StripePaymentModal;
