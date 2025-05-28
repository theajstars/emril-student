import { Button, Divider, Paper, Text } from "@mantine/core";

import { Colors } from "../../Lib/data";
import { getFinancialValueFromNumeric } from "../../Lib/methods";
import { PlanProps, StudentProps } from "../../Lib/types";

import { Link } from "react-router-dom";
import "./styles.scss";
import { IconStar, IconStarFilled } from "@tabler/icons-react";
import { isNumberObject } from "util/types";
interface PlanCardProps {
  plan: PlanProps;
  duration: "monthly" | "yearly";
  isSelected: boolean;
  onSelect: () => void;
  profile?: StudentProps;
}
export default function PlanCard({
  plan,
  duration,
  isSelected,
  onSelect,
  profile,
}: PlanCardProps) {
  const isPlanAlreadyEnrolled = profile?.enrolledPlans.includes(plan.id);
  const isStudentEnrolledInAnotherPlan =
    profile && profile.enrolledPlans
      ? profile.enrolledPlans.length > 0 &&
        profile.enrolledPlans.length > 1 &&
        !isPlanAlreadyEnrolled
      : false;

  return (
    <div className="plan-card-container">
      <Paper
        shadow="sm"
        withBorder
        className={`card-${isPlanAlreadyEnrolled ? "enrolled" : ""}`}
        bd={
          isPlanAlreadyEnrolled
            ? "unset"
            : isSelected
            ? `1px solid ${Colors.PurplePrimary}`
            : "1px solid var(--mantine-color-gray-2)"
        }
      >
        <div className={`card flex-col`}>
          <div className="flex-row align-center width-100">
            <div className="flex-col">
              <Text fw={500} c={Colors.PurplePrimary} fz="sm">
                {plan.name}
              </Text>
              <Text fw={500} c={Colors.GreenPrimary} fz={30}>
                ₦{getFinancialValueFromNumeric(plan.price)}
              </Text>
            </div>
          </div>
          {isPlanAlreadyEnrolled && (
            <div className="icon flex-row justify-end align-center">
              <IconStarFilled
                size={30}
                color={Colors.GreenPrimary}
                className="plan-card-star"
              />
            </div>
          )}
          <Text fw={400} mt={-5} c={Colors.PurplePrimary} fz="xs">
            {duration === "monthly" ? " /month" : "billed annually"}
          </Text>
          <Text fw={400} mt={-1} c={Colors.GraySecondary} fz="sm">
            {plan.description}
          </Text>
          <Divider mt={10} mb={20} w="100%" />
          <Button
            variant={
              isPlanAlreadyEnrolled
                ? "filled"
                : isSelected
                ? "filled"
                : "outline"
            }
            color={Colors.PurplePrimary}
            onClick={isPlanAlreadyEnrolled ? () => {} : onSelect}
            className={isSelected ? "selected" : ""}
            mb={20}
          >
            {isPlanAlreadyEnrolled
              ? "Already Enrolled"
              : isStudentEnrolledInAnotherPlan && !isPlanAlreadyEnrolled
              ? "Change Plan"
              : "Select"}
          </Button>
          {/* <div className="flex-row align-center justify-center">
            <Link to="/plans">
              <Text fw={400} c={Colors.PurplePrimary} fz="xs">
                View Courses
              </Text>
            </Link>
          </div> */}
        </div>
      </Paper>
    </div>
  );
}
