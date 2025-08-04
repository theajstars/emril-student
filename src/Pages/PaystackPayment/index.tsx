import React, { useContext, useState } from "react";

import { Button, Container, Modal, Text } from "@mantine/core";

import { useTranslation } from "react-i18next";

import { usePaystackPayment } from "react-paystack";
import { PaystackProps } from "react-paystack/dist/types";

import {
  InitializePaystackTransactionResponseProps,
  PaymentSuccessResponseProps,
  PlanProps,
  TransactionProps,
  ValidatePaystackTransactionResponseProps,
} from "../../Lib/types";
import "./styles.scss";
import { AppContext } from "../Dashboard";
import { AllFatherContext } from "../../App";
import { PerformRequest } from "../../Lib/usePerformRequest";
import { NonPaginatedResponse } from "../../Lib/responses";
import { Endpoints } from "../../Lib/endpoints";
import { HttpSuccessCodesObj } from "../../Lib/data";
import { DefaultSuccessNotification } from "../../Lib/methods";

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

  const [isValidating, setValidating] = useState<boolean>(false);
  const ValidatePayment = async () => {
    setValidating(true);

    const r = await PerformRequest<NonPaginatedResponse<ValidatePaystackTransactionResponseProps>>({
      route: Endpoints.GetValidatePaystackPayment(transaction?.reference ?? "").route,
      method: Endpoints.GetValidatePaystackPayment(transaction?.reference ?? "").method,
      callback: () => {
        setValidating(false);
      },
    });
    setValidating(false);
    if (r) {
      if (r.status === HttpSuccessCodesObj.Success) {
        DefaultSuccessNotification("Your payment was succesful!");
      }
    }
  };

  return (
    <Modal opened={opened} onClose={onClose}>
      <div className="paystack-payment-container">
        <Text>Paystackkkkkk</Text>
        <Button
          onClick={() => {
            console.log("Paystack config", paystackConfig);
            initializePayment({
              onSuccess: (e: PaymentSuccessResponseProps) => {
                if (e && e.status === "success") {
                }
              },
              onClose: (e) => {
                console.log("Payment closed", e);
              },
            });
          }}
        >
          Pay
        </Button>
      </div>
    </Modal>
  );
};

export default PaystackPaymentModal;
