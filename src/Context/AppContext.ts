import { AdminProfileProps, TeacherProfileProps } from "../Lib/types";

export type AppContextProps =
  | {
      logout: () => any;
      profile?: TeacherProfileProps;
      reloadProfile: () => any;

      isLoadingProfile: boolean;
    }
  | undefined;
