import {
  IconGasStation,
  IconGauge,
  IconManualGearbox,
  IconUsers,
} from "@tabler/icons-react";
import { Badge, Button, Card, Center, Group, Image, Text } from "@mantine/core";

import { PlanProps } from "../../Lib/types";
import {
  getEllipsisFromString,
  getFinancialValueFromNumeric,
} from "../../Lib/methods";
import { Colors } from "../../Lib/data";

import "./styles.scss";
interface PlanCardProps {
  plan: PlanProps;
}
export default function PlanCard({ plan }: PlanCardProps) {
  return (
    <div className="plan-card-container">
      <Card withBorder radius="md" className={"card"}>
        <Card.Section className={"imageSection"}>
          <Image src={plan.thumbnail} alt="Tesla Model S" />
        </Card.Section>

        <Group gap={0} mt="md" h={120}>
          <Text fw={500} h={30}>
            {plan.name}
          </Text>
          <Text h={90} fz="sm" c="dimmed">
            {getEllipsisFromString(plan.description, 100)}
          </Text>

          {/* <Badge variant="outline">25% off</Badge> */}
        </Group>

        <Card.Section className={"section"}>
          <div className="flex-row align-center justify-between">
            <div className="flex-col">
              <Text
                fz="xl"
                c={Colors.GreenPrimary}
                fw={700}
                style={{ lineHeight: 1 }}
              >
                ₦{getFinancialValueFromNumeric(plan.price)}
              </Text>
              <Text
                fz="sm"
                c="dimmed"
                fw={500}
                style={{ lineHeight: 1 }}
                mt={3}
              >
                /month
              </Text>
            </div>

            <Button
              radius="sm"
              color={Colors.GreenPrimary}
              variant="outline"
              w={80}
            >
              Buy
            </Button>
          </div>
        </Card.Section>
      </Card>
    </div>
  );
}
