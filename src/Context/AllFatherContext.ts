import { Dispatch, SetStateAction } from "react";
import { CurrencyProps, StudentProps, TeacherProfileProps } from "../Lib/types";

export type AllFatherContextProps =
  | {
      logout: () => any;
      profile: StudentProps | null;
      currency: CurrencyProps;
    }
  | undefined;
