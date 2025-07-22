import React, { useState } from "react";
import {
  Container,
  Paper,
  Stack,
  Group,
  Avatar,
  Title,
  Text,
  Button,
  Divider,
  ActionIcon,
  Modal,
  TextInput,
  Select,
  Loader,
  Notification,
} from "@mantine/core";
import {
  IconMail,
  IconPhone,
  IconMapPin,
  IconUser,
  IconEdit,
  IconCheck,
  IconX,
} from "@tabler/icons-react";
import { useDisclosure } from "@mantine/hooks";
import "./styles.scss";

// Dummy student data (replace with real API call)
const dummyStudent = {
  name: "Sarah Johnson",
  email: "sarah.johnson@email.com",
  phone: "+44 7849 389090",
  avatar: "https://randomuser.me/api/portraits/women/44.jpg",
  address: {
    line1: "221B Baker Street",
    city: "London",
    country: "GB",
    postalCode: "NW1 6XE",
  },
};

const countryOptions = [
  { value: "GB", label: "United Kingdom" },
  { value: "US", label: "United States" },
  { value: "CA", label: "Canada" },
  { value: "AU", label: "Australia" },
  { value: "DE", label: "Germany" },
  { value: "FR", label: "France" },
];

const Profile: React.FC = () => {
  const [student, setStudent] = useState(dummyStudent);
  const [modalOpened, { open, close }] = useDisclosure(false);
  const [address, setAddress] = useState(student.address);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleAddressChange = (field: string, value: string) => {
    setAddress((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = async () => {
    setLoading(true);
    setError("");
    setSuccess(false);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setStudent((prev) => ({ ...prev, address }));
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        close();
      }, 1200);
    }, 1200);
  };

  return (
    <div className="profile-page-bg">
      <Container size="sm" py="xl">
        <Paper shadow="md" radius="lg" p="xl" className="profile-card">
          <Stack gap="xl" align="center">
            <Avatar src={student.avatar} size={100} radius={50} />
            <Title order={2} className="profile-name">
              {student.name}
            </Title>
            <Group gap="md">
              <Group gap={4}>
                <IconMail size={18} />
                <Text>{student.email}</Text>
              </Group>
              <Group gap={4}>
                <IconPhone size={18} />
                <Text>{student.phone}</Text>
              </Group>
            </Group>
            <Divider my="sm" />
            <Stack gap={4} align="center">
              <Group gap={4}>
                <IconMapPin size={18} />
                <Text>
                  {student.address.line1}, {student.address.city},{" "}
                  {student.address.country} {student.address.postalCode}
                </Text>
              </Group>
              <Button
                variant="light"
                size="xs"
                leftSection={<IconEdit size={16} />}
                onClick={open}
                className="edit-address-btn"
              >
                Edit Address
              </Button>
            </Stack>
          </Stack>
        </Paper>
      </Container>

      {/* Address Edit Modal */}
      <Modal
        opened={modalOpened}
        onClose={close}
        title={
          <Group gap={8}>
            <IconMapPin size={20} />
            Edit Address
          </Group>
        }
        centered
        size="sm"
        className="edit-address-modal"
        overlayProps={{ blur: 2, opacity: 0.5 }}
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSave();
          }}
        >
          <Stack gap="md">
            <TextInput
              label="Address Line"
              placeholder="123 Main Street"
              value={address.line1}
              onChange={(e) => handleAddressChange("line1", e.target.value)}
              required
            />
            <Group gap="md">
              <TextInput
                label="City"
                placeholder="London"
                value={address.city}
                onChange={(e) => handleAddressChange("city", e.target.value)}
                required
                style={{ flex: 1 }}
              />
              <TextInput
                label="Postal Code"
                placeholder="SW1A 1AA"
                value={address.postalCode}
                onChange={(e) =>
                  handleAddressChange("postalCode", e.target.value)
                }
                required
                style={{ flex: 1 }}
              />
            </Group>
            <Select
              label="Country"
              placeholder="Select country"
              data={countryOptions}
              value={address.country}
              onChange={(value) => handleAddressChange("country", value || "")}
              required
            />
            <Group justify="flex-end" gap="sm">
              <Button
                variant="default"
                onClick={close}
                leftSection={<IconX size={16} />}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                loading={loading}
                leftSection={<IconCheck size={16} />}
                className="save-address-btn"
              >
                Save
              </Button>
            </Group>
            {success && (
              <Notification color="green" icon={<IconCheck size={18} />}>
                Address updated!
              </Notification>
            )}
            {error && (
              <Notification color="red" icon={<IconX size={18} />}>
                {error}
              </Notification>
            )}
          </Stack>
        </form>
      </Modal>
    </div>
  );
};

export default Profile;
