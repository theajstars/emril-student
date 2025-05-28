import { Dispatch, SetStateAction } from "react";
import { TeacherProfileProps } from "../Lib/types";

export type AllFatherContextProps =
  | {
      logout: () => any;
      profile: TeacherProfileProps | null;
      setProfile: Dispatch<SetStateAction<TeacherProfileProps | null>>;
    }
  | undefined;
