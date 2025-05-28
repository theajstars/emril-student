import React from "react";

import { useParams } from "react-router-dom";

import { Container } from "@mui/material";

import { Text } from "@mantine/core";

const PurchasePlan: React.FC = () => {
  const { planID } = useParams();
  return (
    <Container>
      <div className="purchase-plan-container">
        <div className="component-header">
          <Text className="label">Purchase Plan</Text>
        </div>
      </div>
    </Container>
  );
};

export default PurchasePlan;
