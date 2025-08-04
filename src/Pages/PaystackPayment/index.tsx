import { Container } from "@mui/material";

import { Button } from "@mantine/core";

import { PaystackButton } from "react-paystack";

import "./styles.scss";
import { PaystackProps } from "react-paystack/dist/types";

export default function PaystackPayment() {
  const paystackConfig: PaystackProps = {
    publicKey: process.env.REACT_APP_PAYSTACK_PUBLIC_TEST as string,
    email: "test@test.com",
    amount: 1000,
    currency: "NGN",
    reference: "1234567890",
  };
  return (
    <Container>
      <div className="paystack-payment-container">
        <PaystackButton {...paystackConfig}>
          <Button>Checkout</Button>
        </PaystackButton>
      </div>
    </Container>
  );
}
