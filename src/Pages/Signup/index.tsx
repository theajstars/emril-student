import { Container } from "@mui/material";

import {
  Text,
  TextInput,
  PasswordInput,
  Button,
  TextProps,
  TextInputProps,
  PasswordInputProps,
} from "@mantine/core";

import {
  Colors,
  HttpErrorCodesObj,
  HttpSuccessCodesObj,
  LogoSmall,
  ValidPasswordLength,
} from "../../Lib/data";

import "./styles.scss";
import { useForm } from "@mantine/form";
import {
  DefaultErrorNotification,
  DefaultSuccessNotification,
  validateEmail,
} from "../../Lib/methods";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { PerformRequest } from "../../Lib/usePerformRequest";
import { Endpoints } from "../../Lib/endpoints";
import { NonPaginatedResponse } from "../../Lib/responses";
import { LoginResponse } from "../../Lib/types";
const Signup: React.FC = () => {
  const navigate = useNavigate();
  const signupForm = useForm({
    initialValues: {
      name: "",
      email: "",
      // phone: "",
      password: "",
      confirmPassword: "",
    },
    validate: {
      name: (value) =>
        value.length < 3 ? "Name must be at least 3 characters" : null,
      email: (value) => (validateEmail(value) ? null : "Invalid email"),
      // phone: (value) =>
      //   value.length !== 11 ? "Phone must be 11 digits" : null,
      password: (value) =>
        value.length < ValidPasswordLength
          ? `Password must be at least ${ValidPasswordLength} characters`
          : null,
      confirmPassword: (value, values) =>
        value.length < ValidPasswordLength
          ? `Confirm Password must be at least ${ValidPasswordLength} characters`
          : value !== values.password
          ? "Passwords do not match"
          : null,
    },
  });

  const [isLoading, setLoading] = useState(false);
  const SignupStudent = async () => {
    const { hasErrors } = signupForm.validate();
    if (!hasErrors) {
      setLoading(true);
      const r = await PerformRequest<NonPaginatedResponse<LoginResponse>>({
        method: Endpoints.GetStudentSignup().method,
        route: Endpoints.GetStudentSignup().route,
        data: signupForm.values,
        callback: () => {
          setLoading(false);
        },
      });
      setLoading(false);
      if (r) {
        if (r.status === HttpSuccessCodesObj.Created) {
          localStorage.setItem("t", r?.data?.data?.token);
          DefaultSuccessNotification("Signup successful");
          navigate("/d/overview");
        } else if (r.status === HttpErrorCodesObj.NotFound) {
          DefaultErrorNotification("User not found");
        } else if (r.status === HttpErrorCodesObj.Conflict) {
          DefaultErrorNotification("User already exists");
        } else if (r.status === HttpErrorCodesObj.Unauthorized) {
          DefaultErrorNotification("Invalid email or password");
        }
      } else {
        DefaultErrorNotification("Signup failed");
      }
    }
  };
  const inputProps: TextInputProps & PasswordInputProps = {
    mb: 15,
    spellCheck: false,
    styles: {
      label: {
        fontSize: 14,
        fontWeight: 400,
        color: Colors.PurpleSecondary,
        marginLeft: 4,
      },
      input: {
        height: 40,
        borderRadius: 5,
      },
    },
  };
  return (
    <div className="signup-container flex-row align-center justify-center">
      <div className="content">
        <img src={LogoSmall} alt="" className="logo" />
        <div className="top">
          <Text c={Colors.PurplePrimary} fw={600} fz={35}>
            Get Started
          </Text>
          <Text c={Colors.PurplePrimary}>
            Fill the form below to create an account
          </Text>
        </div>
        <div className="form">
          <TextInput
            {...inputProps}
            placeholder="John Doe"
            label="Name"
            {...signupForm.getInputProps("name")}
          />
          <TextInput
            {...inputProps}
            placeholder="you@email.com"
            label="Email"
            {...signupForm.getInputProps("email")}
          />
          <TextInput
            {...inputProps}
            placeholder="080********"
            label="Phone"
            display="none"
            {...signupForm.getInputProps("phone")}
          />
          <div className="flex-row align-center justify-between width-100">
            <PasswordInput
              {...inputProps}
              w="49%"
              placeholder="Enter Password"
              label="Password"
              {...signupForm.getInputProps("password")}
            />
            <PasswordInput
              {...inputProps}
              w="49%"
              placeholder="Enter Password Again"
              label="Confirm Password"
              {...signupForm.getInputProps("confirmPassword")}
            />
          </div>
          <Button
            fullWidth
            color={Colors.PurplePrimary}
            onClick={SignupStudent}
            loading={isLoading}
          >
            Signup
          </Button>
          <br />
          <div className="flex-row align-center justify-center width-100">
            <Text c={Colors.BlackPrimary} fz={14}>
              Already have an account?{" "}
              <Link to="/login" className="link">
                Login
              </Link>
            </Text>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Signup;
