import React, { useState } from "react";

import { useNavigate } from "react-router-dom";

import { Container } from "@mui/material";

import { useTranslation } from "react-i18next";

import { useForm } from "@mantine/form";
import { Button, TextInput } from "@mantine/core";

import "./styles.scss";
import { PerformRequest } from "../../../Lib/usePerformRequest";
import { validateEmail } from "../../../Lib/methods";
import { Endpoints } from "../../../Lib/endpoints";
import { HttpErrorCodesObj, HttpSuccessCodesObj } from "../../../Lib/data";

const RequestResetPassword: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const emailForm = useForm({
    initialValues: {
      email: "",
    },
    validate: {
      email: (value) =>
        validateEmail(value) ? null : "Enter a valid email address!",
    },
  });

  const [isLoading, setLoading] = useState(false);
  const SendEmailReset = async () => {
    const { hasErrors } = emailForm.validate();
    if (!hasErrors) {
      setLoading(true);
      const { email } = emailForm.values;

      const r = await PerformRequest({
        method: Endpoints.GetRequestResetPassword().method,
        route: Endpoints.GetRequestResetPassword().route,
        data: {
          email,
        },
        callback: () => {
          setLoading(false);
        },
      });
      setLoading(false);
      if (r) {
        if (r.status === HttpSuccessCodesObj.Created) {
        } else if (r.status === HttpErrorCodesObj.NotFound) {
        } else {
        }
      }
    }
  };

  return (
    <Container maxWidth="sm">
      <div className="reset-password-container"></div>
    </Container>
  );
};

export default RequestResetPassword;
