import { CurrencyProps, FileObjectProps, TransactionProps } from "../types";

export type PaginatedResponse<DataType> = {
  count: number;
  data: DataType;
  limit: number;
  message: string;
  page: number;
  totalRecords: number;
};
export type NonPaginatedResponse<DataType> = {
  data: DataType;
  message: string;
  status: number;
};

export type DefaultAuthResponse = {
  token: string;
};

export type CreateExaminationResponse = {
  id: string;
  adminID: string;
  title: string;
  key: string;
  items: [];
  createdAt: number;
  _id: string;
  __v: number;
};
export type CouponValidationResponse = {
  value: number;
};

export type UploadFilesResponse = {
  data: FileObjectProps[];
  message: string;
  status: number;
};
export type FlutterwaveChargeAuthProps = "redirect" | "pin" | "avs_noauth";
export type FlutterwaveChargeStatus = "pending" | "success" | "failed" | "successful";

export type FlutterwaveInitiatePaymentResponse = {
  charge: {
    status: FlutterwaveChargeStatus;
    message: string;
    data: {
      id: number;
      tx_ref: string;
      flw_ref: string;
      device_fingerprint: string;
      amount: number;
      charged_amount: number;
      app_fee: number;
      merchant_fee: number;
      processor_response: string;
      auth_model: string;
      currency: CurrencyProps;
      ip: string;
      narration: string;
      status: FlutterwaveChargeStatus;
      payment_type: "card";
      plan: number;
      fraud_status: string;
      charge_type: "normal";
      created_at: string;
      account_id: number;
      customer: {
        id: number;
        phone_number: string;
        name: string;
        email: string;
        created_at: string;
      };
      card: {
        first_6digits: string;
        last_4digits: string;
        issuer: string;
        country: string;
        type: string;
        expiry: string;
      };
    };
    meta: {
      authorization: {
        mode: FlutterwaveChargeAuthProps;
        redirect: string;
      };
    };
  };
  transaction: TransactionProps;
};

export type AssetsResponse = {
  logos: {
    legacy: string;
  };
};
