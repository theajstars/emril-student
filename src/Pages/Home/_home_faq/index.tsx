import { motion } from "framer-motion";

import { Title, Accordion } from "@mantine/core";
import { useTranslation } from "react-i18next";

interface FaqObject {
  label: string;
  value: string;
}
export default function HomeFAQ() {
  const { t } = useTranslation();

  const faqs: FaqObject[] = [
    {
      label: t("home.faq.getStarted.question"),
      value: t("home.faq.getStarted.answer"),
    },
    {
      label: t("home.faq.payment.question"),
      value: t("home.faq.payment.answer"),
    },
    {
      label: t("home.faq.refund.question"),
      value: t("home.faq.refund.answer"),
    },
    {
      label: t("home.faq.certificates.question"),
      value: t("home.faq.certificates.answer"),
    },
    {
      label: t("home.faq.access.question"),
      value: t("home.faq.access.answer"),
    },
  ];
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <Title order={2} mb={30} mt={50}>
        {t("home.faq.title")}
      </Title>
      <Accordion variant="separated" radius="md">
        {faqs.map((faq) => (
          <Accordion.Item key={faq.label} value={faq.label}>
            <Accordion.Control>{faq.label}</Accordion.Control>
            <Accordion.Panel>{faq.value}</Accordion.Panel>
          </Accordion.Item>
        ))}
      </Accordion>
    </motion.div>
  );
}
