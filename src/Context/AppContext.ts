import { Dispatch, SetStateAction } from "react";
import {
  AdminProfileProps,
  RequiredStripeCustomerProps,
  RequiredStripePaymentMethodProps,
  StudentProps,
  TeacherProfileProps,
} from "../Lib/types";

export type ThemeValueProps = "light" | "dark";
export type AppContextProps =
  | {
      logout: () => any;
      profile?: StudentProps;
      reloadProfile: () => any;
      isLoadingProfile: boolean;
      stripeProfile?: RequiredStripeCustomerProps;
      paymentMethod?: RequiredStripePaymentMethodProps;
      isLoadingStripeProfile: boolean;
      reloadStripeProfile: () => any;
      theme: ThemeValueProps;
      setTheme: (theme: ThemeValueProps) => void;
    }
  | undefined;
