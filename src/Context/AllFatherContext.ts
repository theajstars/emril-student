import { Dispatch, SetStateAction } from "react";
import { StudentProps, TeacherProfileProps } from "../Lib/types";

export type AllFatherContextProps =
  | {
      logout: () => any;
      profile: StudentProps | null;
    }
  | undefined;
