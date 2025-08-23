import { Dispatch, SetStateAction } from "react";
import { LocationInformationProps, StudentProps, TeacherProfileProps } from "../Lib/types";

export type AllFatherContextProps =
  | {
      logout: () => any;
      profile: StudentProps | null;
      locationInformation: LocationInformationProps | null;
      isLocationInformationLoading: boolean;
      reloadLocationInformation: () => void;
      isDiscountOngoing: {
        isDiscountOngoing: boolean;
        discount: number;
      };
    }
  | undefined;
