import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Button,
  Text,
  TextInput,
  PasswordInput,
  Paper,
  Group,
  Stack,
  Container,
  Title,
  Checkbox,
  Divider,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { motion } from "framer-motion";
import {
  IconMail,
  IconLock,
  IconUser,
  IconPhone,
  IconArrowRight,
  IconCheck,
} from "@tabler/icons-react";

import {
  Colors,
  HttpErrorCodesObj,
  HttpSuccessCodesObj,
  LogoSmall,
  AppName,
  ValidPasswordLength,
} from "../../Lib/data";
import { Endpoints } from "../../Lib/endpoints";
import {
  DefaultErrorNotification,
  DefaultSuccessNotification,
  validateEmail,
} from "../../Lib/methods";
import { NonPaginatedResponse } from "../../Lib/responses";
import { LoginResponse } from "../../Lib/types";
import { PerformRequest } from "../../Lib/usePerformRequest";
import "./styles.scss";

const Signup: React.FC = () => {
  const navigate = useNavigate();

  const signupForm = useForm({
    initialValues: {
      name: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
      agreeToTerms: false,
    },
    validate: {
      name: (value) =>
        value.length < 3 ? "Name must be at least 3 characters" : null,
      email: (value) =>
        validateEmail(value) ? null : "Please enter a valid email!",
      phone: (value) =>
        value.length < 10 ? "Please enter a valid phone number" : null,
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
      agreeToTerms: (value) =>
        !value ? "You must agree to the terms and conditions" : null,
    },
  });

  const [isLoading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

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

  return (
    <div className="signup-page">
      {/* Background Elements */}
      <div className="background-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
        <div className="shape shape-4"></div>
        <div className="shape shape-5"></div>
      </div>

      <Container size="sm" className="signup-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="signup-content"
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
              Join our learning community today
            </Text>
          </motion.div>

          {/* Signup Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Paper className="signup-form" radius="lg" p="xl" withBorder>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  SignupStudent();
                }}
              >
                <Stack gap="lg">
                  {/* Name Input */}
                  <TextInput
                    leftSection={<IconUser size={16} />}
                    label="Full Name"
                    placeholder="Enter your full name"
                    size="md"
                    radius="md"
                    variant="filled"
                    {...signupForm.getInputProps("name")}
                    classNames={{
                      input: "form-input",
                      label: "form-label",
                    }}
                  />

                  {/* Email Input */}
                  <TextInput
                    leftSection={<IconMail size={16} />}
                    label="Email Address"
                    placeholder="Enter your email"
                    size="md"
                    radius="md"
                    variant="filled"
                    {...signupForm.getInputProps("email")}
                    classNames={{
                      input: "form-input",
                      label: "form-label",
                    }}
                  />

                  {/* Phone Input */}
                  <TextInput
                    leftSection={<IconPhone size={16} />}
                    label="Phone Number"
                    placeholder="Enter your phone number"
                    size="md"
                    radius="md"
                    variant="filled"
                    {...signupForm.getInputProps("phone")}
                    classNames={{
                      input: "form-input",
                      label: "form-label",
                    }}
                  />

                  {/* Password Inputs */}
                  <Group gap="md" grow>
                    <PasswordInput
                      leftSection={<IconLock size={16} />}
                      label="Password"
                      placeholder="Create a password"
                      size="md"
                      radius="md"
                      variant="filled"
                      visible={showPassword}
                      onVisibilityChange={setShowPassword}
                      {...signupForm.getInputProps("password")}
                      classNames={{
                        input: "form-input",
                        label: "form-label",
                        visibilityToggle: "password-toggle",
                      }}
                    />
                    <PasswordInput
                      leftSection={<IconLock size={16} />}
                      label="Confirm Password"
                      placeholder="Confirm your password"
                      size="md"
                      radius="md"
                      variant="filled"
                      visible={showConfirmPassword}
                      onVisibilityChange={setShowConfirmPassword}
                      {...signupForm.getInputProps("confirmPassword")}
                      classNames={{
                        input: "form-input",
                        label: "form-label",
                        visibilityToggle: "password-toggle",
                      }}
                    />
                  </Group>

                  {/* Terms and Conditions */}
                  <Checkbox
                    checked={signupForm.values.agreeToTerms}
                    onChange={(e) =>
                      signupForm.setFieldValue("agreeToTerms", e.target.checked)
                    }
                    label={
                      <Text size="sm" c="dimmed">
                        I agree to the{" "}
                        <Link to="/terms" className="terms-link">
                          Terms of Service
                        </Link>{" "}
                        and{" "}
                        <Link to="/privacy" className="terms-link">
                          Privacy Policy
                        </Link>
                      </Text>
                    }
                    classNames={{
                      label: "checkbox-label",
                    }}
                  />

                  {/* Signup Button */}
                  <Button
                    type="submit"
                    size="lg"
                    radius="md"
                    loading={isLoading}
                    className="signup-button"
                    rightSection={
                      isLoading ? (
                        <IconCheck size={16} />
                      ) : (
                        <IconArrowRight size={16} />
                      )
                    }
                  >
                    {isLoading ? "Creating Account..." : "Create Account"}
                  </Button>

                  {/* Divider */}
                  <Divider
                    label="or"
                    labelPosition="center"
                    className="divider"
                  />

                  {/* Social Signup Options */}
                  <Group gap="sm" justify="center">
                    <Button
                      variant="outline"
                      size="md"
                      radius="md"
                      className="social-button"
                    >
                      Continue with Google
                    </Button>
                    <Button
                      variant="outline"
                      size="md"
                      radius="md"
                      className="social-button"
                    >
                      Continue with Twitter
                    </Button>
                  </Group>

                  {/* Login Link */}
                  <Group justify="center" className="login-link-group">
                    <Text size="sm" c="dimmed">
                      Already have an account?{" "}
                      <Link to="/login" className="login-link">
                        Sign in here
                      </Link>
                    </Text>
                  </Group>
                </Stack>
              </form>
            </Paper>
          </motion.div>
        </motion.div>
      </Container>
    </div>
  );
};

export default Signup;
