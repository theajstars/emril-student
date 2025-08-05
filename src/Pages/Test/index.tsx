import { Button, Container } from "@mui/material";
import { PaystackButton } from "react-paystack";

export default function Test() {
  return (
    <Container>
      <Button>
        <PaystackButton
          publicKey={process.env.REACT_APP_PAYSTACK_PUBLIC_TEST as string}
          amount={10000}
          email="test@test.com"
          currency="NGN"
          text="Pay with Paystack"
          onSuccess={() => {
            console.log("success");
          }}
          onClose={() => {
            console.log("closed");
          }}
        />
      </Button>
    </Container>
  );
}
