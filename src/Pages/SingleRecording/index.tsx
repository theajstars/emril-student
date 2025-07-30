import React from "react";
import { useParams } from "react-router-dom";

import { Text } from "@mantine/core";

import { motion } from "framer-motion";

import { IconVideo } from "@tabler/icons-react";
import { Alert } from "@mantine/core";
import { usePerformRequest } from "../../Lib/usePerformRequest";
import { NonPaginatedResponse } from "../../Lib/responses";
import { RecordingProps } from "../../Lib/types";
import { Endpoints } from "../../Lib/endpoints";
import MegaLoader from "../../Components/MegaLoader";
import { useTranslation } from "react-i18next";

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
          {recording && recording.data ? (
            <></>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Alert
                icon={<IconVideo size={20} />}
                title={t("courses.noRecordings")}
                color="blue"
                variant="light"
                className="no-recordings-alert"
              >
                <Text>
                  No recordings found for this course. Check back later for new
                  content!
                </Text>
              </Alert>
            </motion.div>
          )}
        </>
      )}
    </>
  );
};

export default SingleRecording;
