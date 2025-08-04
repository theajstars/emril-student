import React, { useContext, useState } from "react";

import { Button, Container, Modal, Text } from "@mantine/core";

import { useTranslation } from "react-i18next";

import { usePaystackPayment } from "react-paystack";
import { PaystackProps } from "react-paystack/dist/types";

import {
  InitializePaystackTransactionResponseProps,
  PlanProps,
  TransactionProps,
} from "../../Lib/types";
import "./styles.scss";
import { AppContext } from "../Dashboard";
import { AllFatherContext } from "../../App";

interface PaystackPaymentModalProps {
  paystack?: InitializePaystackTransactionResponseProps;
  transaction?: TransactionProps;
  opened: boolean;
  onClose: () => void;
}

const PaystackPaymentModal: React.FC<PaystackPaymentModalProps> = ({
  paystack,
  transaction,
  opened,
  onClose,
}) => {
  const { t } = useTranslation();

  const context = useContext(AppContext);
  const allFatherContext = useContext(AllFatherContext);

  const paystackConfig: PaystackProps = {
    publicKey: process.env.REACT_APP_PAYSTACK_PUBLIC_TEST ?? "",
    email: context?.profile?.email ?? "",
    amount: transaction?.amount ?? 0,
    currency:
      allFatherContext?.locationInformation?.currency ?? localStorage.getItem("currency") ?? "NGN",
    reference: transaction?.reference ?? "",
  };
  const initializePayment = usePaystackPayment(paystackConfig);

  return (
    <Modal opened={opened} onClose={onClose}>
      <div className="paystack-payment-container">
        <Text>Paystackkkkkk</Text>
        <Button
          onClick={() =>
            initializePayment({
              onSuccess: (e) => {
                console.log("Payment successful", e);
              },
              onClose: (e) => {
                console.log("Payment closed", e);
              },
            })
          }
        >
          Pay
        </Button>
      </div>
    </Modal>
  );
};

export default PaystackPaymentModal;
