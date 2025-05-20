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

import { Colors, ValidPasswordLength } from "../../Lib/data";

import "./styles.scss";
import { useForm } from "@mantine/form";
import { validateEmail } from "../../Lib/methods";

const Signup: React.FC = () => {
  const signupForm = useForm({
    initialValues: {
      name: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
    },
    validate: {
      name: (value) =>
        value.length < 3 ? "Name must be at least 3 characters" : null,
      email: (value) => (validateEmail(value) ? "Invalid email" : null),
      phone: (value) =>
        value.length !== 10 ? "Phone must be 10 digits" : null,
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
        height: 47,
        borderRadius: 8,
      },
    },
  };
  return (
    <div className="signup-container flex-row align-center justify-center">
      <div className="content">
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
          <Button fullWidth color={Colors.PurplePrimary}>
            Signup
          </Button>
        </div>
      </div>
    </div>
  );
};
export default Signup;
