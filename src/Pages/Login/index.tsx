import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Button,
  Checkbox,
  PasswordInput,
  Text,
  TextInput,
  Paper,
  Group,
  Stack,
  Divider,
  ActionIcon,
  Tooltip,
  Container,
  Box,
  Title,
  rem,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { motion } from "framer-motion";
import {
  IconEye,
  IconEyeOff,
  IconMail,
  IconLock,
  IconBrandGoogle,
  IconBrandGithub,
  IconSun,
  IconMoon,
  IconArrowRight,
  IconCheck,
} from "@tabler/icons-react";

import {
  Colors,
  HttpErrorCodesObj,
  HttpSuccessCodesObj,
  LogoSmall,
  AppName,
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
import { AllFatherContext } from "../../App";
import "./styles.scss";

const Login: React.FC = () => {
  const navigate = useNavigate();
  const context = useContext(AllFatherContext);
  const { theme, toggleTheme } = context || {
    theme: "light",
    toggleTheme: () => {},
  };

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
  const [showPassword, setShowPassword] = useState<boolean>(false);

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

  const handleSocialLogin = (provider: string) => {
    // Placeholder for social login functionality
    console.log(`Logging in with ${provider}`);
  };

  return (
    <div className="login-page">
      {/* Background Elements */}
      <div className="background-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
        <div className="shape shape-4"></div>
      </div>

      {/* Theme Toggle */}
      <div className="theme-toggle-container">
        <Tooltip
          label={
            theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
          }
          position="bottom"
          withArrow
        >
          <ActionIcon
            onClick={toggleTheme}
            className="theme-toggle"
            variant="subtle"
            size="lg"
            radius="md"
          >
            <motion.div
              key={theme}
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{
                type: "spring",
                stiffness: 200,
                damping: 10,
              }}
            >
              {theme === "dark" ? (
                <IconSun size={18} />
              ) : (
                <IconMoon size={18} />
              )}
            </motion.div>
          </ActionIcon>
        </Tooltip>
      </div>

      <Container size="sm" className="login-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="login-content"
        >
          {/* Logo Section */}
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="logo-section"
          >
            <img src={LogoSmall} alt={AppName} className="logo" />
            <Title order={1} className="app-title">
              {AppName}
            </Title>
            <Text className="welcome-text" size="lg" c="dimmed">
              Welcome back! Please sign in to your account
            </Text>
          </motion.div>

          {/* Login Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Paper className="login-form" radius="lg" p="xl" withBorder>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  LoginTeacher();
                }}
              >
                <Stack gap="lg">
                  {/* Email Input */}
                  <TextInput
                    leftSection={<IconMail size={16} />}
                    label="Email Address"
                    placeholder="Enter your email"
                    size="md"
                    radius="md"
                    variant="filled"
                    {...loginForm.getInputProps("email")}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        LoginTeacher();
                      }
                    }}
                    classNames={{
                      input: "form-input",
                      label: "form-label",
                    }}
                  />

                  {/* Password Input */}
                  <PasswordInput
                    leftSection={<IconLock size={16} />}
                    label="Password"
                    placeholder="Enter your password"
                    size="md"
                    radius="md"
                    variant="filled"
                    visible={showPassword}
                    onVisibilityChange={setShowPassword}
                    {...loginForm.getInputProps("password")}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        LoginTeacher();
                      }
                    }}
                    classNames={{
                      input: "form-input",
                      label: "form-label",
                      visibilityToggle: "password-toggle",
                    }}
                  />

                  {/* Remember Me & Forgot Password */}
                  <Group justify="space-between" align="center">
                    <Checkbox
                      checked={isKeepTeacherLoggedIn}
                      onChange={(e) => setKeepTeacherLoggedIn(e.target.checked)}
                      label="Keep me logged in"
                      classNames={{
                        label: "checkbox-label",
                      }}
                    />
                    <Text
                      component={Link}
                      to="/forgot-password"
                      className="forgot-password-link"
                      size="sm"
                    >
                      Forgot password?
                    </Text>
                  </Group>

                  {/* Login Button */}
                  <Button
                    type="submit"
                    fullWidth
                    size="md"
                    radius="md"
                    loading={isLoggingIn}
                    className="login-button"
                    rightSection={
                      isLoggingIn ? (
                        <IconCheck size={16} />
                      ) : (
                        <IconArrowRight size={16} />
                      )
                    }
                  >
                    {isLoggingIn ? "Signing in..." : "Sign In"}
                  </Button>
                </Stack>
              </form>

              {/* Divider */}
              <Divider
                label="or continue with"
                labelPosition="center"
                my="lg"
                className="divider"
              />

              {/* Social Login Buttons */}
              <Group gap="sm" grow>
                <Button
                  variant="outline"
                  leftSection={<IconBrandGoogle size={16} />}
                  onClick={() => handleSocialLogin("Google")}
                  className="social-button google"
                >
                  Google
                </Button>
                <Button
                  variant="outline"
                  leftSection={<IconBrandGithub size={16} />}
                  onClick={() => handleSocialLogin("GitHub")}
                  className="social-button github"
                >
                  GitHub
                </Button>
              </Group>

              {/* Sign Up Link */}
              <Text ta="center" mt="lg" className="signup-text">
                Don't have an account?{" "}
                <Text
                  component={Link}
                  to="/sign-up"
                  className="signup-link"
                  span
                  fw={600}
                >
                  Sign up
                </Text>
              </Text>
            </Paper>
          </motion.div>
        </motion.div>
      </Container>
    </div>
  );
};

export default Login;
