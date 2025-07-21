import React, { useState } from "react";
import { Button, Card, Stack, Text, Group, Badge, Title } from "@mantine/core";
import { IconCreditCard, IconCheck } from "@tabler/icons-react";
import StripePaymentModal from "./index";
import "./demo.scss";

const StripePaymentDemo: React.FC = () => {
  const [modalOpened, setModalOpened] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<any>(null);

  const plans = [
    {
      id: 1,
      name: "Basic Plan",
      price: 99,
      currency: "GBP",
      duration: "3 months",
      features: [
        "Access to 10 courses",
        "Basic support",
        "Certificate upon completion",
      ],
      originalPrice: 129,
      discount: 23,
    },
    {
      id: 2,
      name: "Premium Plan",
      price: 299,
      currency: "GBP",
      duration: "12 months",
      features: [
        "Access to all courses",
        "Live tutoring sessions",
        "Certificate upon completion",
        "24/7 priority support",
        "Personal mentor",
      ],
      originalPrice: 399,
      discount: 25,
    },
    {
      id: 3,
      name: "Enterprise Plan",
      price: 599,
      currency: "GBP",
      duration: "Lifetime",
      features: [
        "Access to all courses",
        "Live tutoring sessions",
        "Certificate upon completion",
        "24/7 priority support",
        "Personal mentor",
        "Custom learning path",
        "Team management",
        "API access",
      ],
      originalPrice: 799,
      discount: 25,
    },
  ];

  const customerInfo = {
    name: "John Doe",
    email: "john.doe@example.com",
    phone: "+44 7849 389090",
  };

  const handlePlanSelect = (plan: any) => {
    setSelectedPlan(plan);
    setModalOpened(true);
  };

  return (
    <div className="stripe-demo-container">
      <Stack gap="xl">
        <div className="demo-header">
          <Title order={1} mb="md">
            Choose Your Plan
          </Title>
          <Text c="dimmed" size="lg">
            Select the perfect plan for your learning journey
          </Text>
        </div>

        <div className="plans-grid">
          {plans.map((plan) => (
            <Card
              key={plan.id}
              withBorder
              p="xl"
              radius="lg"
              className="plan-card"
              onClick={() => handlePlanSelect(plan)}
            >
              <Stack gap="lg">
                <div>
                  <Title order={3} mb="xs">
                    {plan.name}
                  </Title>
                  <Text c="dimmed" size="sm">
                    {plan.duration}
                  </Text>
                </div>

                <div>
                  <Group gap="xs" align="baseline">
                    <Text size="2rem" fw={700} c="violet">
                      {plan.currency} {plan.price}
                    </Text>
                    {plan.originalPrice && (
                      <Text
                        size="lg"
                        c="dimmed"
                        style={{ textDecoration: "line-through" }}
                      >
                        {plan.currency} {plan.originalPrice}
                      </Text>
                    )}
                  </Group>
                  {plan.discount && (
                    <Badge color="green" variant="light" size="sm">
                      {plan.discount}% OFF
                    </Badge>
                  )}
                </div>

                <Stack gap="xs">
                  {plan.features.map((feature, index) => (
                    <Group key={index} gap="sm">
                      <IconCheck
                        size={16}
                        color="var(--mantine-color-green-6)"
                      />
                      <Text size="sm">{feature}</Text>
                    </Group>
                  ))}
                </Stack>

                <Button
                  fullWidth
                  size="lg"
                  leftSection={<IconCreditCard size={18} />}
                  className="select-plan-button"
                >
                  Select Plan
                </Button>
              </Stack>
            </Card>
          ))}
        </div>

        {/* Stripe Payment Modal */}
        <StripePaymentModal
          opened={modalOpened}
          onClose={() => setModalOpened(false)}
          planDetails={selectedPlan}
          customerInfo={customerInfo}
        />
      </Stack>
    </div>
  );
};

export default StripePaymentDemo;
