import { HttpErrorCodesProps, HttpSuccessCodesProps, ProfileTypeProps } from "../types";
import FlutterwaveLogoFull from "../../Assets/IMG/flutterwave-full.svg";
import FlutterwaveLogoSmall from "../../Assets/IMG/flutterwave-small.svg";
import StripeLogo from "../../Assets/IMG/stripe.png";
import PaystackLogo from "../../Assets/IMG/paystack.png";

export const AppName = "Emril Academy";

export const OperationMode: "live" | "test" = "live";

export const ContactInformation = {
  email: "info@emrilacademy.com",
};
export const Colors = {
  BlackPrimary: "var(--black-primary)",
  BluePrimary: "var(--blue-primary)",
  BlueSecondary: "var(--blue-secondary)",

  PurplePrimary: "var(--purple-primary)",
  PurpleSecondary: "var(--purple-secondary)",
  PurpleTertiary: "var(--purple-tertiary)",

  GreenLight: "var(--green-light)",
  GreenPrimary: "var(--green-primary)",
  GreenSecondary: "var(--green-secondary)",

  GrayPrimary: "var(--gray-primary)",

  GrayTertiary: "var(--gray-tertiary)",
  GraySecondary: "var(--gray-secondary)",
  White: "var(--white-primary)",
  WhiteBlueTransparent: "var(--white-blue-transparent)",
  RedPrimary: "var(--red-primary)",
  OrangePrimary: "var(--orange-primary)",
  OrangeSecondary: "var(--orange-secondary)",
  Transparent: "var(--transparent)",
};
export const ValidIDLength = 32;
export { StripeLogo, FlutterwaveLogoFull, FlutterwaveLogoSmall, PaystackLogo };

export const HttpSuccessCodes: HttpSuccessCodesProps[] = [200, 201];
export const HttpErrorCodes: HttpErrorCodesProps[] = [400, 401, 402, 403, 404, 409, 500];

export const HttpSuccessCodesObj = {
  Success: 200,
  Created: 201,
  Accepted: 202,
  NoContent: 204,
};
export const HttpErrorCodesObj = {
  BadRequest: 400,
  Unauthorized: 401,
  Forbidden: 403,
  NotFound: 404,
  Conflict: 409,
  InternalServerError: 500,
  UnprocessableEntity: 422,
  Expired: 410,
};

export const ValidOtpLength = 6;
export const OtpWaitTime = 5;
export const ValidPasswordLength = 8;

export const AdminRolesList = [
  { label: "Super Admin", value: "superadmin" },
  { label: "Admin", value: "admin" },
];

export const ProfileTypesList: ProfileTypeProps[] = ["student", "teacher", "admin"];

export const YesOrNoList = [
  { label: "Yes", value: "yes", alternativeLabel: "Active" },
  { label: "No", value: "no", alternativeLabel: "Inactive" },
];

export const AppDomain = "emrilacademy.com";
export const AppLocation = "10 Adeyemi Odukomaya, Magodo, Lagos, Nigeria";

export const SocialMediaLinks = {
  instagram: "https://www.instagram.com/emrilacademy",
  linkedin: "https://www.linkedin.com/company/emrilacademy",
  youtube: "https://www.youtube.com/@emrilacademy",
  facebook: "https://www.facebook.com/emrilacademy",
  twitter: "https://www.twitter.com/emrilacademy",
};
