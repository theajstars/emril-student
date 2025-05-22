import { motion } from "framer-motion";

import { Title, Accordion } from "@mantine/core";

interface FaqObject {
  label: string;
  value: string;
}
export default function HomeFAQ() {
  const faqs: FaqObject[] = [
    {
      label: "How do I get started with a course?",
      value:
        "Getting started is easy! Simply browse our course catalog, select a course that interests you, and click 'Enroll Now'. You'll have immediate access to all course materials and can start learning right away.",
    },
    {
      label: "What payment methods do you accept?",
      value:
        "We accept all major credit cards (Visa, MasterCard, American Express), PayPal, and various other payment methods depending on your region. All payments are secure and encrypted.",
    },
    {
      label: "Can I get a refund if I'm not satisfied?",
      value:
        "Yes! We offer a 30-day money-back guarantee for all courses. If you're not satisfied with your purchase, you can request a full refund within 30 days of enrollment.",
    },
    {
      label: "Do you offer certificates upon completion?",
      value:
        "Yes, all our courses come with a certificate of completion. You can download your certificate as soon as you finish the course requirements.",
    },
    {
      label: "How long do I have access to a course?",
      value:
        "Once you enroll in a course, you have lifetime access to all course materials, including any future updates. You can learn at your own pace and revisit the content whenever you want.",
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
        Frequently Asked Questions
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
