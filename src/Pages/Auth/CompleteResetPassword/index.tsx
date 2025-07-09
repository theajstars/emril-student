import React from "react";

import { useParams } from "react-router-dom";

import { Container } from "@mui/material";

import { useTranslation } from "react-i18next";

import "./styles.scss";

const CompleteResetPassword: React.FC = () => {
  return (
    <Container>
      <div className="complete-reset-password"></div>
    </Container>
  );
};

export default CompleteResetPassword;
