import React, { useContext, useState } from "react";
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
  Badge,
} from "@mantine/core";
import {
  IconMail,
  IconPhone,
  IconMapPin,
  IconUser,
  IconEdit,
  IconCheck,
  IconX,
  IconCalendar,
} from "@tabler/icons-react";
import { useDisclosure } from "@mantine/hooks";
import "./styles.scss";
import { AppContext } from "../Dashboard";
import { PerformRequest } from "../../Lib/usePerformRequest";
import { Endpoints } from "../../Lib/endpoints";
import { useForm } from "@mantine/form";
import { StudentProps } from "../../Lib/types";
import { HttpErrorCodesObj, HttpSuccessCodesObj } from "../../Lib/data";
import { DefaultSuccessNotification } from "../../Lib/methods";
import MegaLoader from "../../Components/MegaLoader";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";

dayjs.extend(relativeTime);

const Profile: React.FC = () => {
  const context = useContext(AppContext);

  const [modalOpened, { open, close }] = useDisclosure(false);

  const [loading, setLoading] = useState(false);

  const profile = context?.profile as StudentProps;

  const addressForm = useForm({
    initialValues: {
      street: profile?.address?.street,
      city: profile?.address?.city,
      country: profile?.address?.country,
      zip: profile?.address?.zip,
    },
    validate: {
      street: (value) => (value.length > 0 ? null : "Street is required"),
      city: (value) => (value.length > 0 ? null : "City is required"),
      country: (value) => (value.length > 0 ? null : "Country is required"),
      zip: (value) => (value.length > 0 ? null : "Zip is required"),
    },
  });
  const UpdateAddress = async () => {
    const { hasErrors } = addressForm.validate();
    if (!hasErrors) {
      setLoading(true);
      const address = addressForm.values;
      const r = await PerformRequest({
        method: Endpoints.GetStudentUpdateAddress().method,
        route: Endpoints.GetStudentUpdateAddress().route,
        data: {
          address: address,
        },
        callback: () => {
          setLoading(false);
        },
      });
      setLoading(false);
      if (r) {
        if (r.status === HttpSuccessCodesObj.Success) {
          DefaultSuccessNotification("Your address has been updated!");
        } else {
          if (r.status === HttpErrorCodesObj.Conflict) {
          }
        }
      }
    }
  };
  return (
    <div className="profile-page-bg">
      {context && context.profile ? (
        <>
          <Container size="lg" py="xl">
            <Paper
              shadow="md"
              radius="lg"
              p="xl"
              className="profile-card"
              style={{ padding: "2rem" }}
            >
              <Stack gap="xl" align="center" style={{ gap: "1.5rem" }}>
                <Avatar size={100} radius={50} />
                <Title
                  order={2}
                  className="profile-name"
                  style={{ fontSize: "1.8rem" }}
                >
                  {profile?.name}
                </Title>
                <Group gap="lg" style={{ gap: "2rem" }}>
                  <Group gap={4}>
                    <IconMail size={18} />
                    <Text size="md">{profile?.email}</Text>
                  </Group>
                  <Group gap={4}>
                    <IconPhone size={18} />
                    <Text size="md">{"N/A"}</Text>
                  </Group>
                </Group>

                {/* Join Date Section */}
                <Group gap={4}>
                  <IconCalendar size={18} />
                  <Text size="sm" c="dimmed">
                    Joined {dayjs(profile?.createdAt).format("MMMM DD, YYYY")}
                  </Text>
                  <Badge variant="light" color="blue" size="xs">
                    {dayjs(profile?.createdAt).fromNow()}
                  </Badge>
                </Group>

                <Divider my="sm" style={{ margin: "1rem 0" }} />
                <Stack gap={4} align="center">
                  <Group gap={4}>
                    <IconMapPin size={18} />
                    <Text size="md">
                      {profile.address?.street}, {profile.address?.city},{" "}
                      {profile.address?.country} {profile.address?.zip}
                    </Text>
                  </Group>
                  <Button
                    variant="light"
                    size="sm"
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
            <form onSubmit={addressForm.onSubmit(() => UpdateAddress())}>
              <Stack gap="md">
                <TextInput
                  label="Street"
                  placeholder="123 Main Street"
                  {...addressForm.getInputProps("street")}
                  required
                />
                <Group gap="md">
                  <TextInput
                    label="City"
                    placeholder="London"
                    {...addressForm.getInputProps("city")}
                    required
                    style={{ flex: 1 }}
                  />
                  <TextInput
                    label="Zip"
                    placeholder="SW1A 1AA"
                    {...addressForm.getInputProps("zip")}
                    required
                    style={{ flex: 1 }}
                  />
                </Group>
                <Select
                  label="Country"
                  placeholder="Select country"
                  data={[
                    { value: "GB", label: "United Kingdom" },
                    { value: "US", label: "United States" },
                    { value: "CA", label: "Canada" },
                    { value: "AU", label: "Australia" },
                    { value: "DE", label: "Germany" },
                    { value: "FR", label: "France" },
                  ]}
                  {...addressForm.getInputProps("country")}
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
              </Stack>
            </form>
          </Modal>
        </>
      ) : (
        <MegaLoader />
      )}
    </div>
  );
};

export default Profile;
