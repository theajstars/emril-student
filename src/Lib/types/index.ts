import { Icon } from "@tabler/icons-react";

import Stripe from "@stripe/stripe-js";

export type DateTimestampProps = number;
export interface NavbarRoute {
  link: string;
  label: string;
  icon: Icon;
}

export type LoginResponse = {
  token: string;
};

export type PaginationProps = {
  page: number;
  limit: number;
};

export type HttpMethodProps = "GET" | "POST" | "PUT" | "DELETE" | "PATCH";
export interface EndpointReponseProps {
  route: string;
  method: HttpMethodProps;
}
export type AdminRoleProps = "superadmin" | "admin";
export interface AdminProfileProps {
  _id: string;
  id: string;
  email: string;
  name: string;
  phone: string;
  password: string;
  role: AdminRoleProps;
  createdAt: DateTimestampProps;
  createdBy: string;
  conversationID: string;
  __v: number;
}
export interface StudentProps {
  id: string;
  name: string;
  email: string;
  previousEmail: string;
  password: string;
  login_method: "email_and_password" | "google" | "apple";
  isEmailVerified: boolean;
  isPhoneVerified: boolean;
  isActive: boolean; // A STUDENT IS ACTIVE WHEN THEY HAVE MADE A PAYMENT ON THE PLATFORM
  isAccountDeleted: boolean;
  isAccountSuspended: boolean;
  enrolledPlans: string[];
  conversationID: string;
  createdAt: DateTimestampProps;
  updatedAt: DateTimestampProps;
  address: {
    country: string;
    city: string;
    zip: string;
    street: string;
  };
  deletedAt: DateTimestampProps;
}
export interface TeacherProfileProps {
  _id: string;
  id: string;
  name: string;
  email: string;
  phone: string;
  isEmailVerified: boolean;
  isPhoneVerified: boolean;
  isActive: boolean;
  isAccountDeleted: boolean;
  isAccountSuspended: boolean;
  createdAt: DateTimestampProps;
  courses: string[];
  __v: number;
  conversationID: string;
  lastLogin: number;
}

export interface PlanProps {
  id: string; // ALSO THE STRIPE PRODUCT ID
  name: string;
  description: string;
  tag: string;
  price: number;

  stripePriceID: string;

  flutterwavePlanIds?: { currency: CurrencyProps; id: string }[];
  flutterwavePlanTokens?: { currency: CurrencyProps; token: string }[];

  paystackPlanCodes: {
    currency: PaystackCurrencyProps;
    code: string;
  }[];
  duration: number;
  thumbnail?: string;
  isActive: boolean;
  createdAt: DateTimestampProps;
  updatedAt: DateTimestampProps;
  students: string[];
}
export interface CourseProps {
  id: string;
  name: string;
  description: string;
  thumbnail: string;
  images: string[];
  planID: string;
  teacherHistory: string[];
  isActive: boolean;
  createdAt: DateTimestampProps;
  createdBy: string;
  teacherID: string;
}
export type FileObjectProps = {
  id: string;
  path: string;
  timestamp: number;
  cloudinaryID: string;
  name: string;
};

export interface TransactionProps {
  id: string;
  studentID: string;
  planID: string; // ID OF THE PLAN BEING PURCHASED
  createdAt: number;
  reference: string; // PAYSTACK REFERENCE OR STRIPE ID
  type: "renewal" | "new"; // IS IT A SUBSCRIPTION RENEWAL OR FIRST TIME PURCHASE
  amount: number;
  provider: "paystack" | "stripe" | "flutterwave";
  status: "pending" | "success" | "failed" | "successful";
  flwReference?: string;
  currency?: CurrencyProps;
}

export interface CheckoutProps {
  id: string;
  studentID: string;
  amount: number;
  paystackReference: string;
  createdAt: DateTimestampProps;
  planID: string;
}
export interface LessonProps {
  _id: string;
  id: string;
  title: string;
  description: string;
  courseID: string;
  createdAt: DateTimestampProps;
  runTimes: number[]; // ARRAY OF RUN TIMES (TIMESTAMPS)
  createdBy: string;
  updatedAt: number;
  updatedBy: string;
  initialRunTime: number;

  isActive: boolean;
  __v: number;
}

export type ProfileTypeProps = "student" | "teacher" | "admin";
export interface MessageProps {
  id: string;
  message: string;
  senderID: string;
  createdAt: DateTimestampProps;
  isTeacher: boolean;
  name: string;
}
export interface ConversationProps {
  id: string;
  studentID: string;
  participantID: string;
  participantName: string;
  studentName: string;
  createdAt: DateTimestampProps;
  createdBy?: string;
  lastMessageOn?: DateTimestampProps;
  lastMessage?: MessageProps;
}

export interface EntityProps {
  id: string;
  name: string;
  email: string;
  entityType: ProfileTypeProps;
}

export interface RoomProps {
  id: string;
  lessonID: string;
  lessonTitle: string;
  roomID: string;
  token: string; // TOKEN USED BY TEACHER TO JOIN THE ROOM
  isActive: boolean;
  createdAt: number;
  createdBy: string;
  updatedAt: number;
  updatedBy: string;
}

export interface MaterialProps {
  id: string;
  title: string;
  description: string;
  files: string[];
  lessonID: string;
  courseID: string;
  createdAt: number;
  createdBy: string;
  updatedAt: number;
  updatedBy: string;
}

export interface BlogCommentProps {
  studentID: string;
  content: string;
  id: string;
  name: string;
  createdAt: DateTimestampProps;
}

interface BlogLikeProps {
  studentID: string;
  createdAt: DateTimestampProps;
}

export interface BlogProps {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  content: string;
  tags: string[];
  createdAt: DateTimestampProps;
  createdBy: string;
  updatedAt?: DateTimestampProps;
  likes: BlogLikeProps[];
  comments: BlogCommentProps[];
}

export interface RequiredStripeCustomerProps {
  id: string;
  balance: number;
  created: number;
  currency: string;

  email: string;
  invoice_prefix: string;
  invoice_settings: {
    default_payment_method: string | Stripe.PaymentMethod;
  };

  name: string;
  phone: string | null;
}

export interface RequiredStripePaymentMethodProps {
  id: string;
  object: "payment_method";
  card: {
    brand: string;
    country: string;
    display_brand: string;
    exp_month: number;
    exp_year: number;
    fingerprint: string;
    funding: string;
    last4: string;
    networks: {
      available: string[];
    };
    created: number;
    customer: string; // Customer ID
    livemode: boolean;
    type: string;
  };
}
export interface SubscriptionProps {
  id: string;
  studentID: string;
  planID: string;
  status: "active" | "canceled" | "past_due" | "unpaid" | "inactive";
  provider: "stripe" | "paystack";
  // Stripe fields
  stripeSubscriptionID?: string;
  stripeCustomerID?: string;
  // Paystack fields
  paystackSubscriptionCode?: string;
  paystackCustomerCode?: string;
  paystackPlanCode?: string;
  paystackAuthorizationCode?: string;

  // Flutterwave fields
  flutterwaveSubscriptionID?: string;
  flutterwaveCustomerID?: string;
  flutterwavePlanCode?: string;
  flutterwaveAuthorizationCode?: string;
  currentPeriodStart: DateTimestampProps;
  currentPeriodEnd: DateTimestampProps;
  cancelledAt?: DateTimestampProps; // Date when the subscription was cancelled
  cancelAtPeriodEnd: boolean;
  createdAt: DateTimestampProps;
  updatedAt: DateTimestampProps;
  expiresAt?: DateTimestampProps;
}

export interface RecordingProps {
  id: string;
  lessonID: string;
  courseID: string;
  files: string[];
  createdBy: string;
  createdAt: DateTimestampProps;
  lastUpdatedAt: DateTimestampProps;
}
export type PaymentProvider = "stripe" | "paystack" | "flutterwave";

export type CurrencyProps = "NGN" | "USD" | "EUR" | "GBP" | "CAD";
export type PaystackCurrencyProps = "NGN" | "USD";

export interface LocationInformationProps {
  country: string;
  name: string;
  native: string;
  phone: number[];
  continent: string;
  capital: string;
  currency: CurrencyProps;
  languages: string[];
  continent_name: string;
}

export interface InitializePaystackTransactionResponseProps {
  authorization_url: string;
  access_code: string;
  reference: string;
}

export interface PaymentSuccessResponseProps {
  reference: string;
  trans: string;
  status: "success" | "failed";
  message: "Approved";
  transaction: string;
  trxref: string;
  redirecturl: string;
}

export interface ValidatePaystackTransactionResponseProps {
  id: number;
  domain: "test" | "live";
  status: "success" | "failed";
  reference: string;
  receipt_number: string | null;
  amount: number;
  message: string | null;
  gateway_response: string;
  paid_at: "2025-08-04T21:15:13.000Z";
  created_at: string;
  channel: "card";
  currency: PaystackCurrencyProps;
  ip_address: string;
  metadata: string;
  log: {
    start_time: number;
    time_spent: number;
    attempts: number;
    errors: number;
    success: boolean;
    mobile: boolean;
    input: [];
    history: [
      {
        type: "action";
        message: string;
        time: number;
      },
      {
        type: "success";
        message: "Successfully paid with card";
        time: 11;
      }
    ];
  };
  fees: 51;
  fees_split: null;
  authorization: {
    authorization_code: string;
    bin: string;
    last4: string;
    exp_month: string;
    exp_year: string;
    channel: "card";
    card_type: "visa";
    bank: string;
    country_code: string;
    brand: "visa";
    reusable: boolean;
    signature: string;
    account_name: string | null;
  };
  customer: {
    id: number;
    first_name: string | null;
    last_name: string | null;
    email: string;
    customer_code: string;
    phone: string | null;
    metadata: string | null;
    risk_action: "default";
    international_format_phone: null;
  };
  plan: null;
  split: {};
  order_id: string | null;
  paidAt: string;
  createdAt: string;
  requested_amount: number;
  pos_transaction_data: string | null;
  source: string | null;
  fees_breakdown: string | null;
  connect: string | null;
  transaction_date: string;
  plan_object: {};
  subaccount: {};
}

export interface StudentLifeHistoryData {
  student: {
    id: string;
    name: string;
    email: string;
    login_method: "email_and_password" | "google" | "apple";
    isEmailVerified: boolean;
    isPhoneVerified: boolean;
    isActive: boolean;
    isAccountDeleted: boolean;
    isAccountSuspended: boolean;
    address: {
      country: string;
      city: string;
      zip: string;
      street: string;
      _id?: string;
    };
    createdAt: number;
    updatedAt: number;
  };
  statistics: {
    totalSubscriptions: number;
    activeSubscriptions: number;
    totalTransactions: number;
    successfulTransactions: number;
    totalSpent: number;
    totalAssessmentsTaken: number;
    averageScore: number;
    totalPlansEnrolled: number;
    totalCoursesEnrolled: number;
    totalBatchesJoined: number;
  };
  subscriptions: Array<{
    id: string;
    planID: string;
    status: "active" | "canceled" | "past_due" | "unpaid" | "inactive";
    provider: PaymentProvider;
    currentPeriodStart: number;
    currentPeriodEnd: number;
    cancelAtPeriodEnd: boolean;
    createdAt: number;
    updatedAt: number;
    expiresAt: number;
    transactionIDs: string[];
  }>;
  transactions: Array<{
    id: string;
    planID: string;
    reference: string;
    type: "renewal" | "new";
    amount: number;
    provider: PaymentProvider;
    status: "pending" | "success" | "failed" | "successful";
    currency: CurrencyProps;
    createdAt: number;
    updatedAt: number;
  }>;
  assessments: Array<{
    id: string;
    lessonID: string;
    title: string;
    courseID: string;
    questions: Array<{
      id: string;
      title: string;
      options: Array<{
        label: string;
        value: string;
      }>;
      answer: string[] | null;
      type: "single" | "multiple";
    }>;
    studentAttempt: {
      scores: number[];
    } | null;
    createdAt: number;
    createdBy: string;
    updatedAt: number;
    updatedBy: string;
    isActive: boolean;
  }>;
  attempts: Array<{
    id: string;
    assessmentID: string;
    date: number;
    score: number;
  }>;
  enrolledPlans: Array<{
    id: string;
    name: string;
  }>;
  courses: Array<{
    id: string;
    name: string;
    planID: string;
  }>;
  batches: Array<{
    id: string;
    courseID: string;
    teacherID?: string;
  }>;
}
