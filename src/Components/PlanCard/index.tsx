import { Button, Divider, Paper, Text } from "@mantine/core";

import { Colors } from "../../Lib/data";
import { getFinancialValueFromNumeric } from "../../Lib/methods";
import { PlanProps, StudentProps } from "../../Lib/types";

import { Link } from "react-router-dom";
import "./styles.scss";
import {
  IconCheck,
  IconRosetteDiscountCheckFilled,
  IconStar,
  IconStarFilled,
} from "@tabler/icons-react";
import { isNumberObject } from "util/types";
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
        h={350}
        bd={
          isSelected
            ? `1px solid ${Colors.PurplePrimary}`
            : "1px solid var(--mantine-color-gray-2)"
        }
      >
        <div className={`card flex-col justify-between`}>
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

          <Text fw={400} mt={-5} c={Colors.PurplePrimary} fz="xs">
            {duration === "monthly" ? " /month" : "billed annually"}
          </Text>
          <Text fw={400} mt={-1} c={Colors.GraySecondary} fz="sm">
            {plan.description}
          </Text>
          <div className="flex-col width-100">
            <Divider mt={10} mb={20} w="100%" />
            <div className="flex-row align-center justify-center">
              {isSelected && (
                <IconRosetteDiscountCheckFilled
                  color={Colors.PurplePrimary}
                  size={19}
                />
              )}
              <Text
                fw={400}
                c={Colors.PurplePrimary}
                fz="md"
                className="pointer"
                ta="center"
                onClick={onSelect}
              >
                {isSelected ? "Selected" : "View Courses"}
              </Text>
            </div>
            <Link to={`/d/purchase-plan/${plan.id}`}>
              <Button
                mt={15}
                variant={"outline"}
                fullWidth
                style={{
                  cursor: "pointer",
                }}
                color={Colors.PurplePrimary}
              >
                Purchase
              </Button>
            </Link>
          </div>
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
