import React from "react";
import { useNavigate } from "react-router-dom";
import { Button, Text } from "@mantine/core";
import { IconArrowLeft, IconHome } from "@tabler/icons-react";
import { Colors } from "../../Lib/data";
import "./styles.scss";

const Error404: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="error-container">
      <div className="error-content">
        <div className="error-code">
          <Text
            fw={900}
            fz={180}
            style={{
              color: Colors.PurplePrimary,
              lineHeight: 1,
              textShadow: `0 0 40px ${Colors.PurplePrimary}40`,
            }}
          >
            404
          </Text>
        </div>

        <div className="error-message">
          <Text fw={700} fz={32} c="dark.7" mb={16}>
            Oops! Page Not Found
          </Text>
          <Text fz="lg" c="dimmed" mb={32} maw={500} ta="center">
            The page you're looking for doesn't exist or has been moved. Let's
            get you back on track!
          </Text>
        </div>

        <div className="error-actions">
          <Button
            leftSection={<IconArrowLeft size={20} />}
            variant="light"
            size="lg"
            radius="xl"
            onClick={() => navigate(-1)}
            className="back-button"
          >
            Go Back
          </Button>
          <Button
            leftSection={<IconHome size={20} />}
            size="lg"
            radius="xl"
            onClick={() => navigate("/d")}
            className="home-button"
          >
            Back to Home
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Error404;
