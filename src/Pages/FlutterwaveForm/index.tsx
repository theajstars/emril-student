import React, { useContext, useState } from "react";
import {
  TextInput,
  PasswordInput,
  Button,
  Paper,
  Title,
  Group,
  Stack,
  Text,
  Container,
  Center,
  Loader,
  Modal,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import {
  IconCreditCard,
  IconUser,
  IconCalendar,
  IconLock,
} from "@tabler/icons-react";
import "./styles.scss";
import { Link } from "react-router-dom";
import { PlanProps } from "../../Lib/types";
import { AppContext } from "../Dashboard";

const validateCardNumber = (value: string) => {
  const sanitized = value.replace(/\s+/g, "");
  if (!/^[0-9]{16}$/.test(sanitized)) return "Card number must be 16 digits";
  return null;
};
const validateExpiry = (value: string) => {
  if (!/^(0[1-9]|1[0-2])\/(\d{2})$/.test(value)) return "Format MM/YY";
  // Check if expired
  const [mm, yy] = value.split("/").map(Number);
  const now = new Date();
  const exp = new Date(2000 + yy, mm);
  if (exp < now) return "Card expired";
  return null;
};
const validateCVV = (value: string) => {
  if (!/^[0-9]{3,4}$/.test(value)) return "CVV must be 3 or 4 digits";
  return null;
};

interface FlutterwaveModalProps {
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

const FlutterwaveModal = ({
  opened,
  onClose,
  planDetails,
  customerInfo,
  onSuccess,
  onError,
}: FlutterwaveModalProps) => {
  const [loading, setLoading] = useState(false);
  const form = useForm({
    initialValues: {
      cardNumber: "",
      cardName: "",
      expiry: "",
      cvv: "",
    },
    validate: {
      cardNumber: validateCardNumber,
      cardName: (v) => (v.trim().length < 2 ? "Enter cardholder name" : null),
      expiry: validateExpiry,
      cvv: validateCVV,
    },
  });

  const handleSubmit = (values: typeof form.values) => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      form.reset();
      // Show success notification or animation here
      alert("Payment submitted! (Demo only)");
    }, 1800);
  };
  const context = useContext(AppContext);
  const handleClose = () => {
    onClose();
  };
  return (
    <>
      {context && context.profile ? (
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
          <div className="flutterwave-form-container">
            <Container size={420} my={60}>
              <Paper radius={24} p={32} shadow="xl" className="form">
                <Center mb={16}>
                  <IconCreditCard size={40} color="#7c3aed" />
                </Center>
                <Title order={2} ta="center" mb={8} className="gradient-title">
                  Card Payment
                </Title>
                <Text c="dimmed" size="sm" ta="center" mb={24}>
                  Enter your card details to complete your payment securely.
                </Text>
                <form onSubmit={form.onSubmit(handleSubmit)} autoComplete="off">
                  <Stack gap={18}>
                    <TextInput
                      label="Card Number"
                      placeholder="1234 5678 9012 3456"
                      leftSection={<IconCreditCard size={18} />}
                      maxLength={19}
                      {...form.getInputProps("cardNumber")}
                      onChange={(e) => {
                        // Format as 1234 5678 9012 3456
                        let v = e.target.value.replace(/\D/g, "").slice(0, 16);
                        v = v.replace(/(.{4})/g, "$1 ").trim();
                        form.setFieldValue("cardNumber", v);
                      }}
                      inputMode="numeric"
                      required
                    />
                    <TextInput
                      label="Cardholder Name"
                      placeholder="Name on card"
                      leftSection={<IconUser size={18} />}
                      {...form.getInputProps("cardName")}
                      required
                    />
                    <Group grow>
                      <TextInput
                        label="Expiry Date"
                        placeholder="MM/YY"
                        leftSection={<IconCalendar size={18} />}
                        maxLength={5}
                        {...form.getInputProps("expiry")}
                        onChange={(e) => {
                          // Format as MM/YY
                          let v = e.target.value
                            .replace(/[^0-9]/g, "")
                            .slice(0, 4);
                          if (v.length > 2)
                            v = v.slice(0, 2) + "/" + v.slice(2);
                          form.setFieldValue("expiry", v);
                        }}
                        inputMode="numeric"
                        required
                      />
                      <PasswordInput
                        label="CVV"
                        placeholder="123"
                        leftSection={<IconLock size={18} />}
                        maxLength={4}
                        {...form.getInputProps("cvv")}
                        inputMode="numeric"
                        required
                      />
                    </Group>
                    <Button
                      type="submit"
                      size="md"
                      radius="md"
                      fullWidth
                      className="pay-now-btn"
                      loading={loading}
                      disabled={loading}
                      mt={8}
                    >
                      {loading ? <Loader size={20} color="white" /> : "Pay Now"}
                    </Button>
                  </Stack>
                </form>
              </Paper>
            </Container>
          </div>
        </Modal>
      ) : (
        <div>
          <Text>Please login to continue</Text>
        </div>
      )}
    </>
  );
};

export default FlutterwaveModal;
