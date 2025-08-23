import { Dispatch, SetStateAction } from "react";
import { LocationInformationProps, StudentProps, TeacherProfileProps } from "../Lib/types";
import { AssetsResponse } from "../Lib/responses";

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
      assets: AssetsResponse | null;
    }
  | undefined;
