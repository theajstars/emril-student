import { Dispatch, SetStateAction } from "react";
import {
  AdminProfileProps,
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
      theme: ThemeValueProps;
      setTheme: (theme: ThemeValueProps) => void;
    }
  | undefined;
