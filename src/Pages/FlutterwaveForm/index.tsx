import {
  Button,
  Center,
  Group,
  Loader,
  Modal,
  Paper,
  PasswordInput,
  Stack,
  Text,
  TextInput,
  Title,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { IconCalendar, IconCreditCard, IconLock, IconUser } from "@tabler/icons-react";
import { useContext, useState } from "react";
import { FlutterwaveLogoSmall } from "../../Lib/data";
import { PlanProps } from "../../Lib/types";
import { AppContext } from "../Dashboard";
import "./styles.scss";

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
  const cardForm = useForm({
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

  const handleSubmit = (values: typeof cardForm.values) => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      cardForm.reset();
      // Show success notification or animation here
      alert("Payment submitted! (Demo only)");
    }, 1800);
  };
  const context = useContext(AppContext);
  const handleClose = () => {
    onClose();
  };

  // INITIATE PAYMENT MIGHT ALSO FINALIZE PAYMENT IF NO FURTHER AUTHORIZATION FROM THE CARD ISSUER IS REQUIRED
  const InitiatePayment = async () => {
    const { hasErrors } = cardForm.validate();
    if (!hasErrors && planDetails && planDetails.id) {
      try {
        const { cardNumber, cardName, expiry, cvv } = cardForm.values;
        const d = {
          planID: planDetails?.id,
          card_number: cardNumber,
          cvv,
          // expiry_month, expiry_year
          amount: planDetails.price,
          // phone_number
          cardholder_name: cardName,
        };
      } catch (error) {}
    }
  };
  return (
    <>
      {context && context.profile ? (
        <Modal
          opened={opened}
          onClose={handleClose}
          size="lg"
          centered
          withCloseButton={false}
          className="stripe-payment-modal"
          overlayProps={{
            blur: 2,
            opacity: 0.6,
          }}
        >
          <div className="flutterwave-form-container">
            <Paper radius={24} p={32} shadow="xl" className="form">
              <Center mb={16}>
                <img className="flutterwave-logo" src={FlutterwaveLogoSmall} alt="" />
              </Center>
              <Title order={2} ta="center" mb={8} className="gradient-title">
                Card Payment
              </Title>
              <Text c="dimmed" size="sm" ta="center" mb={24}>
                Enter your card details to complete your payment securely.
              </Text>
              <form onSubmit={cardForm.onSubmit(handleSubmit)} autoComplete="off">
                <Stack gap={18}>
                  <TextInput
                    label="Card Number"
                    placeholder="1234 5678 9012 3456"
                    leftSection={<IconCreditCard size={18} />}
                    maxLength={19}
                    {...cardForm.getInputProps("cardNumber")}
                    onChange={(e) => {
                      // Format as 1234 5678 9012 3456
                      let v = e.target.value.replace(/\D/g, "").slice(0, 16);
                      v = v.replace(/(.{4})/g, "$1 ").trim();
                      cardForm.setFieldValue("cardNumber", v);
                    }}
                    inputMode="numeric"
                    required
                  />
                  <TextInput
                    label="Cardholder Name"
                    placeholder="Name on card"
                    leftSection={<IconUser size={18} />}
                    {...cardForm.getInputProps("cardName")}
                    required
                  />
                  <Group grow>
                    <TextInput
                      label="Expiry Date"
                      placeholder="MM/YY"
                      leftSection={<IconCalendar size={18} />}
                      maxLength={5}
                      {...cardForm.getInputProps("expiry")}
                      onChange={(e) => {
                        // Format as MM/YY
                        let v = e.target.value.replace(/[^0-9]/g, "").slice(0, 4);
                        if (v.length > 2) v = v.slice(0, 2) + "/" + v.slice(2);
                        cardForm.setFieldValue("expiry", v);
                      }}
                      inputMode="numeric"
                      required
                    />
                    <PasswordInput
                      label="CVV"
                      placeholder="123"
                      leftSection={<IconLock size={18} />}
                      maxLength={4}
                      {...cardForm.getInputProps("cvv")}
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
