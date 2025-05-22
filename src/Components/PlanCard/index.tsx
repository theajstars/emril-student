import {
  IconGasStation,
  IconGauge,
  IconManualGearbox,
  IconUsers,
} from "@tabler/icons-react";
import { Badge, Button, Card, Center, Group, Image, Text } from "@mantine/core";
import "./styles.scss";
import { PlanProps } from "../../Lib/types";
import { getEllipsisFromString } from "../../Lib/methods";
const mockdata = [
  { label: "4 passengers", icon: IconUsers },
  { label: "100 km/h in 4 seconds", icon: IconGauge },
  { label: "Automatic gearbox", icon: IconManualGearbox },
  { label: "Electric", icon: IconGasStation },
];
interface PlanCardProps {
  plan: PlanProps;
}
export default function PlanCard({ plan }: PlanCardProps) {
  const features = mockdata.map((feature) => (
    <Center key={feature.label}>
      <feature.icon size={16} className={"icon"} stroke={1.5} />
      <Text size="xs">{feature.label}</Text>
    </Center>
  ));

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

        <Card.Section className={"section"} mt="md">
          <Text fz="sm" c="dimmed" className={"label"}>
            Basic configuration
          </Text>

          <Group gap={8} mb={-8}>
            {features}
          </Group>
        </Card.Section>

        <Card.Section className={"section"}>
          <Group gap={30}>
            <div>
              <Text fz="xl" fw={700} style={{ lineHeight: 1 }}>
                $168.00
              </Text>
              <Text
                fz="sm"
                c="dimmed"
                fw={500}
                style={{ lineHeight: 1 }}
                mt={3}
              >
                per day
              </Text>
            </div>

            <Button radius="xl" style={{ flex: 1 }}>
              Rent now
            </Button>
          </Group>
        </Card.Section>
      </Card>
    </div>
  );
}
