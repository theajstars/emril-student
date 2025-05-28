import { Container } from "@mui/material";
import { Text } from "@mantine/core";
const Overview: React.FC = () => {
  return (
    <Container>
      <div className="overview-container">
        <div className="component-header">
          <Text className="label">My Learning</Text>
        </div>
      </div>
    </Container>
  );
};
export default Overview;
