import React, { useState } from "react";
import {
  Container,
  Grid2 as Grid,
  Grid2Props as GridProps,
} from "@mui/material";
import { Divider, SegmentedControl, Text } from "@mantine/core";
import { usePerformRequest } from "../../Lib/usePerformRequest";
import { PaginatedResponse } from "../../Lib/responses";
import { PaginationProps, PlanProps } from "../../Lib/types";
import { Endpoints } from "../../Lib/endpoints";

import "./styles.scss";
import MegaLoader from "../../Components/MegaLoader";
import PlanCard from "../../Components/PlanCard";

const Plans: React.FC = () => {
  const [pagination, setPagination] = useState<PaginationProps>({
    page: 1,
    limit: 10,
  });
  const { data: plans, isLoading: isLoadingPlans } = usePerformRequest<
    PaginatedResponse<PlanProps[]>
  >({
    method: "POST",
    route: Endpoints.GetPlans(pagination.page, pagination.limit).route,
  });

  const [duration, setDuration] = useState<"monthly" | "yearly">("monthly");
  const [selectedPlan, setSelectedPlan] = useState<string | null>("");
  const gridProps: GridProps = {
    size: {
      xs: 12,
      sm: 6,
      md: 4,
      lg: 4,
      xl: 2,
    },
  };

  return (
    <div className="plans-container">
      <Container maxWidth="lg">
        <div className="component-header flex-row align-end justify-between">
          <Text className="label">Plans</Text>
        </div>
        {isLoadingPlans ? (
          <MegaLoader />
        ) : (
          <div className="plans">
            <SegmentedControl
              value={duration}
              onChange={(value) => setDuration(value as "monthly" | "yearly")}
              data={[
                { label: "Monthly", value: "monthly" },
                { label: "Yearly", value: "yearly" },
              ]}
            />
            <Grid {...gridProps} spacing={3} container>
              {plans?.data?.map((plan) => (
                <Grid key={plan.id} {...gridProps}>
                  <PlanCard
                    key={plan.id}
                    plan={plan}
                    duration={duration}
                    isSelected={plan.id === selectedPlan}
                    onSelect={() => setSelectedPlan(plan.id)}
                  />
                </Grid>
              ))}
            </Grid>
          </div>
        )}
      </Container>
    </div>
  );
};

export default Plans;
