import React, { useState, useEffect } from "react";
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
  Badge,
  Alert,
  Loader,
  Progress,
  ThemeIcon,
  Grid,
  TextInput,
  Select,
  Checkbox,
  List,
} from "@mantine/core";
import {
  IconX,
  IconCreditCard,
  IconLock,
  IconShield,
  IconCheck,
  IconAlertCircle,
  IconBrandStripe,
  IconCreditCardOff,
  IconWallet,
  IconReceipt,
  IconUser,
  IconMail,
  IconPhone,
  IconMapPin,
  IconBuilding,
  IconCalendar,
  IconClock,
  IconDiscount,
  IconGift,
  IconArrowRight,
  IconArrowLeft,
  IconRefresh,
  IconBrandVisa,
  IconBrandMastercard,
  IconBrandPaypal,
  IconBrandApple,
  IconBrandGoogle,
} from "@tabler/icons-react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import { loadStripe } from "@stripe/stripe-js";
import {
  Elements,
  CardElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import "./styles.scss";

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
  const [step, setStep] = useState(1);
  const [billingInfo, setBillingInfo] = useState({
    firstName: customerInfo?.name?.split(" ")[0] || "",
    lastName: customerInfo?.name?.split(" ").slice(1).join(" ") || "",
    email: customerInfo?.email || "",
    phone: customerInfo?.phone || "",
    address: "",
    city: "",
    country: "",
    postalCode: "",
    company: "",
  });
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [saveCard, setSaveCard] = useState(false);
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
      }

      // Here you would typically send the paymentMethod.id to your backend
      // to create a payment intent and complete the payment

      // Simulate payment processing
      await new Promise((resolve) => setTimeout(resolve, 2000));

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
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      {/* Progress Bar */}
      <Box mb="xl">
        <Progress
          value={step * 33.33}
          size="sm"
          color="violet"
          radius="xl"
          className="checkout-progress"
        />
        <Group justify="space-between" mt="xs">
          <Text size="xs" c="dimmed">
            Billing Info
          </Text>
          <Text size="xs" c="dimmed">
            Payment
          </Text>
          <Text size="xs" c="dimmed">
            Confirmation
          </Text>
        </Group>
      </Box>

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div
            key="billing"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <Stack gap="lg">
              <div className="step-header">
                <ThemeIcon variant="light" color="blue" size="lg">
                  <IconUser size={20} />
                </ThemeIcon>
                <div>
                  <Title order={3}>Billing Information</Title>
                  <Text c="dimmed" size="sm">
                    Please provide your billing details
                  </Text>
                </div>
              </div>

              <Grid gutter="md">
                <Grid.Col span={6}>
                  <TextInput
                    label="First Name"
                    placeholder="John"
                    value={billingInfo.firstName}
                    onChange={(e) =>
                      setBillingInfo({
                        ...billingInfo,
                        firstName: e.target.value,
                      })
                    }
                    required
                  />
                </Grid.Col>
                <Grid.Col span={6}>
                  <TextInput
                    label="Last Name"
                    placeholder="Doe"
                    value={billingInfo.lastName}
                    onChange={(e) =>
                      setBillingInfo({
                        ...billingInfo,
                        lastName: e.target.value,
                      })
                    }
                    required
                  />
                </Grid.Col>
                <Grid.Col span={12}>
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
                </Grid.Col>
                <Grid.Col span={12}>
                  <TextInput
                    label="Phone Number"
                    placeholder="+44 7849 389090"
                    value={billingInfo.phone}
                    onChange={(e) =>
                      setBillingInfo({ ...billingInfo, phone: e.target.value })
                    }
                    leftSection={<IconPhone size={16} />}
                  />
                </Grid.Col>
                <Grid.Col span={12}>
                  <TextInput
                    label="Company (Optional)"
                    placeholder="Your Company Ltd"
                    value={billingInfo.company}
                    onChange={(e) =>
                      setBillingInfo({
                        ...billingInfo,
                        company: e.target.value,
                      })
                    }
                    leftSection={<IconBuilding size={16} />}
                  />
                </Grid.Col>
                <Grid.Col span={12}>
                  <TextInput
                    label="Address"
                    placeholder="123 Main Street"
                    value={billingInfo.address}
                    onChange={(e) =>
                      setBillingInfo({
                        ...billingInfo,
                        address: e.target.value,
                      })
                    }
                    leftSection={<IconMapPin size={16} />}
                    required
                  />
                </Grid.Col>
                <Grid.Col span={6}>
                  <TextInput
                    label="City"
                    placeholder="London"
                    value={billingInfo.city}
                    onChange={(e) =>
                      setBillingInfo({ ...billingInfo, city: e.target.value })
                    }
                    required
                  />
                </Grid.Col>
                <Grid.Col span={6}>
                  <TextInput
                    label="Postal Code"
                    placeholder="SW1A 1AA"
                    value={billingInfo.postalCode}
                    onChange={(e) =>
                      setBillingInfo({
                        ...billingInfo,
                        postalCode: e.target.value,
                      })
                    }
                    required
                  />
                </Grid.Col>
                <Grid.Col span={12}>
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
                </Grid.Col>
              </Grid>

              <Group justify="space-between" mt="xl">
                <Button
                  variant="outline"
                  onClick={onClose}
                  leftSection={<IconX size={16} />}
                >
                  Cancel
                </Button>
                <Button
                  onClick={() => setStep(2)}
                  rightSection={<IconArrowRight size={16} />}
                  disabled={
                    !billingInfo.firstName ||
                    !billingInfo.lastName ||
                    !billingInfo.email
                  }
                >
                  Continue to Payment
                </Button>
              </Group>
            </Stack>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="payment"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <Stack gap="lg">
              <div className="step-header">
                <ThemeIcon variant="light" color="violet" size="lg">
                  <IconCreditCard size={20} />
                </ThemeIcon>
                <div>
                  <Title order={3}>Payment Method</Title>
                  <Text c="dimmed" size="sm">
                    Choose your preferred payment method
                  </Text>
                </div>
              </div>

              {/* Payment Method Selection */}
              <Card
                withBorder
                p="md"
                radius="md"
                className="payment-method-card"
              >
                <Group gap="md" mb="md">
                  <ThemeIcon variant="light" color="violet" size="sm">
                    <IconBrandStripe size={16} />
                  </ThemeIcon>
                  <Text fw={600}>Secure Payment</Text>
                </Group>

                <div className="payment-methods">
                  <Button
                    variant={paymentMethod === "card" ? "light" : "subtle"}
                    color="violet"
                    fullWidth
                    justify="flex-start"
                    leftSection={<IconCreditCard size={16} />}
                    onClick={() => setPaymentMethod("card")}
                    mb="xs"
                  >
                    Credit or Debit Card
                  </Button>

                  <Group gap="xs" className="card-brands">
                    <IconBrandVisa size={24} color="#1a1f71" />
                    <IconBrandMastercard size={24} color="#eb001b" />
                    <IconBrandPaypal size={24} color="#003087" />
                    <IconBrandApple size={24} color="#000000" />
                    <IconBrandGoogle size={24} color="#4285f4" />
                  </Group>
                </div>

                {paymentMethod === "card" && (
                  <Box mt="md" className="card-element-container">
                    <Text size="sm" fw={500} mb="xs">
                      Card Details
                    </Text>
                    <CardElement options={CARD_ELEMENT_OPTIONS} />
                  </Box>
                )}
              </Card>

              {/* Order Summary */}
              <Card withBorder p="md" radius="md" className="order-summary">
                <Title order={4} mb="md">
                  Order Summary
                </Title>

                <Stack gap="xs">
                  <Group justify="space-between">
                    <Text size="sm">{planDetails.name}</Text>
                    <Text size="sm" fw={600}>
                      {planDetails.currency} {planDetails.price}
                    </Text>
                  </Group>

                  {planDetails.discount && (
                    <Group justify="space-between">
                      <Text size="sm" c="green">
                        Discount ({planDetails.discount}%)
                      </Text>
                      <Text size="sm" c="green" fw={600}>
                        -{planDetails.currency} {totals.discount.toFixed(2)}
                      </Text>
                    </Group>
                  )}

                  <Group justify="space-between">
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
                </Stack>
              </Card>

              {/* Additional Options */}
              <Card withBorder p="md" radius="md">
                <Stack gap="md">
                  <Checkbox
                    label="Save this card for future payments"
                    checked={saveCard}
                    onChange={(event) =>
                      setSaveCard(event.currentTarget.checked)
                    }
                  />
                  <Checkbox
                    label="I agree to the Terms of Service and Privacy Policy"
                    checked={agreedToTerms}
                    onChange={(event) =>
                      setAgreedToTerms(event.currentTarget.checked)
                    }
                    required
                  />
                </Stack>
              </Card>

              <Group justify="space-between" mt="xl">
                <Button
                  variant="outline"
                  onClick={() => setStep(1)}
                  leftSection={<IconArrowLeft size={16} />}
                >
                  Back
                </Button>
                <Button
                  onClick={handleSubmit}
                  loading={loading}
                  disabled={!agreedToTerms}
                  rightSection={<IconLock size={16} />}
                  className="pay-button"
                >
                  {loading
                    ? "Processing..."
                    : `Pay ${planDetails.currency} ${totals.total.toFixed(2)}`}
                </Button>
              </Group>
            </Stack>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Stack gap="xl" align="center" ta="center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <ThemeIcon
                  variant="gradient"
                  gradient={{ from: "green", to: "teal" }}
                  size={80}
                  radius="xl"
                  className="success-icon"
                >
                  <IconCheck size={40} />
                </ThemeIcon>
              </motion.div>

              <div>
                <Title order={2} mb="md">
                  Payment Successful!
                </Title>
                <Text c="dimmed" size="lg">
                  Thank you for your purchase. You will receive a confirmation
                  email shortly.
                </Text>
              </div>

              <Card withBorder p="lg" radius="md" className="success-details">
                <Stack gap="md">
                  <Group justify="space-between">
                    <Text fw={600}>Order ID</Text>
                    <Badge variant="light" color="violet">
                      #EMR-{Date.now().toString().slice(-8)}
                    </Badge>
                  </Group>
                  <Group justify="space-between">
                    <Text fw={600}>Amount Paid</Text>
                    <Text fw={700} c="green">
                      {planDetails.currency} {totals.total.toFixed(2)}
                    </Text>
                  </Group>
                  <Group justify="space-between">
                    <Text fw={600}>Plan</Text>
                    <Text>{planDetails.name}</Text>
                  </Group>
                </Stack>
              </Card>

              <Button
                onClick={onClose}
                size="lg"
                rightSection={<IconArrowRight size={16} />}
              >
                Continue to Dashboard
              </Button>
            </Stack>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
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
}) => {
  const { t } = useTranslation();
  const [paymentStatus, setPaymentStatus] = useState<
    "idle" | "processing" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSuccess = () => {
    setPaymentStatus("success");
  };

  const handleError = (error: string) => {
    setPaymentStatus("error");
    setErrorMessage(error);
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
      size="xl"
      centered
      withCloseButton={false}
      className="stripe-payment-modal"
      overlayProps={{
        blur: 3,
        opacity: 0.7,
      }}
    >
      <Container size="lg" py="xl">
        {/* Header */}
        <Group justify="space-between" align="center" mb="xl">
          <Group gap="md">
            <ThemeIcon variant="light" color="violet" size="lg">
              <IconBrandStripe size={24} />
            </ThemeIcon>
            <div>
              <Title order={3}>Secure Checkout</Title>
              <Text c="dimmed" size="sm">
                Powered by Stripe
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
          Your payment information is encrypted and secure. We use
          industry-standard SSL encryption to protect your data.
        </Alert>

        {/* Main Content */}
        <Elements stripe={stripePromise}>
          <CheckoutForm
            onSuccess={handleSuccess}
            onError={handleError}
            planDetails={planDetails}
            customerInfo={customerInfo}
            onClose={handleClose}
          />
        </Elements>

        {/* Error Alert */}
        <AnimatePresence>
          {paymentStatus === "error" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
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
            </motion.div>
          )}
        </AnimatePresence>
      </Container>
    </Modal>
  );
};

export default StripePaymentModal;
