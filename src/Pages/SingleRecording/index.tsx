import React from "react";
import { useParams } from "react-router-dom";
import { Alert, Text } from "@mantine/core";
import { motion } from "framer-motion";
import { IconVideo } from "@tabler/icons-react";
import { useTranslation } from "react-i18next";
import MegaLoader from "../../Components/MegaLoader";
import { usePerformRequest } from "../../Lib/usePerformRequest";
import { NonPaginatedResponse } from "../../Lib/responses";
import { RecordingProps } from "../../Lib/types";
import { Endpoints } from "../../Lib/endpoints";
import "./styles.scss";
import { Container } from "@mui/material";

const SingleRecording: React.FC = () => {
  const { recordingID } = useParams();
  const { t } = useTranslation();

  const { data: recording, isLoading: isLoadingRecording } = usePerformRequest<
    NonPaginatedResponse<RecordingProps>
  >({
    method: Endpoints.GetSingleRecording(recordingID as string).method,
    route: Endpoints.GetSingleRecording(recordingID as string).route,
  });

  return (
    <>
      {isLoadingRecording ? (
        <MegaLoader />
      ) : (
        <>
          <br />
          <Container maxWidth="lg">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Alert
                icon={<IconVideo size={20} />}
                title="Recording Details"
                color="blue"
                variant="light"
                className="no-recordings-alert"
              >
                <Text>Recording ID: {recordingID}</Text>
                {recording?.data?.files && (
                  <Text mt="xs">
                    Files: {recording.data.files.length} videos available
                  </Text>
                )}
              </Alert>
            </motion.div>
          </Container>
        </>
      )}
    </>
  );
};

export default SingleRecording;
