import { Container } from "@mui/material";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  Button,
  Checkbox,
  PasswordInput,
  Text,
  TextInput,
} from "@mantine/core";
import { useForm } from "@mantine/form";

import {
  Colors,
  HttpErrorCodesObj,
  HttpSuccessCodesObj,
  LogoSmall,
} from "../../Lib/data";
import { Endpoints } from "../../Lib/endpoints";
import {
  DefaultErrorNotification,
  parseString,
  validateEmail,
} from "../../Lib/methods";
import { NonPaginatedResponse } from "../../Lib/responses";

import { LoginResponse } from "../../Lib/types";
import { PerformRequest } from "../../Lib/usePerformRequest";
import "./styles.scss";
const Login: React.FC = () => {
  const navigate = useNavigate();
  interface LoginFormProps {
    email: string;
    password: string;
  }
  const loginForm = useForm<LoginFormProps>({
    initialValues: {
      email: "",
      password: "",
    },
    validate: {
      email: (value) =>
        validateEmail(value) ? null : "Please enter a valid email!",
      password: (value) =>
        value && value.length >= 6 ? null : "At LEAST 6 characters!",
    },
  });
  const [isKeepTeacherLoggedIn, setKeepTeacherLoggedIn] =
    useState<boolean>(false);
  const [isLoggingIn, setLoggingIn] = useState<boolean>(false);
  // IF THE USER SPECIFIES KEEP LOGGED IN, GENERATE LONGER LASTING TOKEN
  const LoginTeacher = async () => {
    const { hasErrors: formHasErrors } = loginForm.validate();
    if (!formHasErrors) {
      const { email, password } = loginForm.values;
      setLoggingIn(true);
      const r = await PerformRequest<NonPaginatedResponse<LoginResponse>>({
        method: Endpoints.GetTeacherLogin().method,
        route: Endpoints.GetTeacherLogin().route,
        data: {
          email: parseString(email, true),
          password: password,
        },
        callback: () => {
          setLoggingIn(false);
        },
      });
      setLoggingIn(false);
      if (r) {
        if (r.status === HttpSuccessCodesObj.Success) {
          localStorage.setItem("t", r.data.data.token);
          navigate("/d/courses");
        } else if (r.status === HttpErrorCodesObj.NotFound) {
          DefaultErrorNotification("Account does not exist!");
        } else if (r.status === HttpErrorCodesObj.Unauthorized) {
          DefaultErrorNotification("Invalid email or password");
        }
      }
    }
  };

  const inputProps = {
    className: "input",
    spellCheck: false,
  };

  return (
    <Container maxWidth="xs">
      <div className="login-container flex-row align-center justify-center width-100">
        <div className="content flex-col align-center justify-between">
          <img src={LogoSmall} alt="" className="logo" />
          <Text c={Colors.PurplePrimary} fz={18}>
            Please login to continue 👇
          </Text>
          <TextInput
            type="email"
            name="email"
            label="Email Address"
            placeholder={`you@email.com`}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                LoginTeacher();
              }
            }}
            {...inputProps}
            {...loginForm.getInputProps("email")}
          />
          <PasswordInput
            label="Password"
            placeholder="Enter your password"
            {...inputProps}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                LoginTeacher();
              }
            }}
            {...loginForm.getInputProps("password")}
          />
          <div className="flex-row align-center justify-start width-100">
            <Checkbox
              checked={isKeepTeacherLoggedIn}
              onChange={(e) => {
                setKeepTeacherLoggedIn(e.target.checked);
              }}
            />
            <Text
              onClick={() => {
                setKeepTeacherLoggedIn(!isKeepTeacherLoggedIn);
              }}
              c={Colors.BlackPrimary}
              ml={10}
              fz={15}
            >
              Keep me logged in
            </Text>
          </div>
          <Button
            fullWidth
            onClick={LoginTeacher}
            color={Colors.PurplePrimary}
            loading={isLoggingIn}
          >
            Continue
          </Button>
          <Text c={Colors.BlackPrimary} fz={14}>
            Don't have an account?{" "}
            <Link to="/sign-up" className="link">
              Sign up
            </Link>
          </Text>
        </div>
      </div>
    </Container>
  );
};

export default Login;
