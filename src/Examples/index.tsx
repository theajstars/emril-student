import React from "react";
import { Text, Card, Group, Badge, Loader } from "@mantine/core";
import { useCountryDetection } from "../Hooks";

const CountryDetectionExample: React.FC = () => {
  const { country, countryCode, isLoading, error, refetch } =
    useCountryDetection();

  if (isLoading) {
    return (
      <Card p="md">
        <Group>
          <Loader size="sm" />
          <Text>Detecting your location...</Text>
        </Group>
      </Card>
    );
  }

  if (error) {
    return (
      <Card p="md">
        <Text color="red">Error: {error}</Text>
      </Card>
    );
  }

  return (
    <Card p="md">
      <Group>
        <Text>
          Your country: <strong>{country}</strong>
        </Text>
        <Badge>{countryCode}</Badge>
      </Group>
    </Card>
  );
};

export default CountryDetectionExample;
