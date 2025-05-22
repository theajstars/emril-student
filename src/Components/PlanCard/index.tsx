import {
  IconGasStation,
  IconGauge,
  IconManualGearbox,
  IconUsers,
} from "@tabler/icons-react";
import {
  Badge,
  Button,
  Card,
  Center,
  Divider,
  Group,
  Image,
  Paper,
  Text,
} from "@mantine/core";

import { PlanProps } from "../../Lib/types";
import {
  getEllipsisFromString,
  getFinancialValueFromNumeric,
} from "../../Lib/methods";
import { Colors } from "../../Lib/data";

import "./styles.scss";
import { Link } from "react-router-dom";
interface PlanCardProps {
  plan: PlanProps;
  duration: "monthly" | "yearly";
  isSelected: boolean;
  onSelect: () => void;
}
export default function PlanCard({
  plan,
  duration,
  isSelected,
  onSelect,
}: PlanCardProps) {
  return (
    <div className="plan-card-container">
      <Paper
        shadow="sm"
        withBorder
        bd={
          isSelected
            ? `1px solid ${Colors.PurplePrimary}`
            : "1px solid var(--mantine-color-gray-2)"
        }
      >
        <div className="card flex-col">
          <div className="flex-row align-center">
            <div className="flex-col">
              <Text fw={500} c={Colors.GraySecondary} fz="sm">
                {plan.name}
              </Text>
              <Text fw={500} c={Colors.GreenPrimary} fz={30}>
                ₦{getFinancialValueFromNumeric(plan.price)}
              </Text>
            </div>
            {/* <img src={plan.thumbnail} className="thumbnail" alt={plan.name} /> */}
          </div>
          <Text fw={400} mt={-5} c={Colors.GrayPrimary} fz="xs">
            {duration === "monthly" ? " /month" : "billed annually"}
          </Text>
          <Text fw={400} mt={-5} c={Colors.GraySecondary} fz="sm">
            {plan.description}
          </Text>
          <Divider mt={10} mb={20} />
          <Button
            variant={isSelected ? "filled" : "outline"}
            color={Colors.PurplePrimary}
            onClick={onSelect}
            className={isSelected ? "selected" : ""}
            mb={20}
          >
            {isSelected ? "Selected Plan" : "Select"}
          </Button>
          <div className="flex-row align-center justify-center">
            <Link to="/plans">
              <Text fw={400} c={Colors.PurplePrimary} fz="xs">
                View Courses
              </Text>
            </Link>
          </div>
        </div>
      </Paper>
    </div>
  );
}
