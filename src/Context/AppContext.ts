import { Dispatch, SetStateAction } from "react";
import { AdminProfileProps, TeacherProfileProps } from "../Lib/types";

export type ThemeValueProps = "light" | "dark";
export type AppContextProps =
  | {
      logout: () => any;
      profile?: TeacherProfileProps;
      reloadProfile: () => any;

      isLoadingProfile: boolean;
      theme: ThemeValueProps;
      setTheme: Dispatch<SetStateAction<ThemeValueProps>>;
    }
  | undefined;
