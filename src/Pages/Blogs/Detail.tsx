import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { BlogProps } from "../../Lib/types";
import {
  Button,
  Container,
  Group,
  Text,
  Badge,
  Image,
  Stack,
} from "@mantine/core";
import { IconArrowLeft } from "@tabler/icons-react";
import "./styles.scss";

// Dummy blog data for demo (replace with real fetch in production)
const blogs: BlogProps[] = [
  {
    id: "1",
    title: "How to Learn Faster: 7 Science-Backed Tips",
    description: "Unlock your learning potential with these proven strategies.",
    thumbnail:
      "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=800&q=80",
    content: `Learning is a lifelong journey. Here are 7 science-backed tips to help you learn faster and retain more.\n\n1. Spaced Repetition\n2. Active Recall\n3. Interleaving\n4. Elaboration\n5. Dual Coding\n6. Retrieval Practice\n7. Sleep and Exercise\n\nApply these techniques to supercharge your studies!`,
    tags: ["Learning", "Productivity", "Science"],
    createdAt: Date.now() - 1000 * 60 * 60 * 24 * 2,
    createdBy: "Jane Doe",
  },
  {
    id: "2",
    title: "The Power of Community in Online Education",
    description: "Why learning together leads to better outcomes.",
    thumbnail:
      "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=800&q=80",
    content: `Online education doesn't have to be lonely. Discover how community and collaboration can boost your motivation, accountability, and results.\n\n- Join study groups\n- Participate in forums\n- Attend live sessions\n\nTogether, we go further!`,
    tags: ["Community", "Online Learning"],
    createdAt: Date.now() - 1000 * 60 * 60 * 24 * 5,
    createdBy: "John Smith",
  },
];

const BlogDetail: React.FC = () => {
  const { blogID } = useParams<{ blogID: string }>();
  const navigate = useNavigate();
  const blog = blogs.find((b) => b.id === blogID);

  if (!blog) {
    return (
      <Container size="sm" className="blog-detail-container">
        <Text size="xl" fw={700} mt={40} ta="center">
          Blog not found.
        </Text>
        <Group justify="center" mt="lg">
          <Button
            leftSection={<IconArrowLeft size={18} />}
            onClick={() => navigate(-1)}
          >
            Back
          </Button>
        </Group>
      </Container>
    );
  }

  return (
    <div className="blog-detail-bg">
      <div className="blogs-bg-dots">
        <div className="blogs-bg-dot blogs-bg-dot1" />
        <div className="blogs-bg-dot blogs-bg-dot2" />
        <div className="blogs-bg-dot blogs-bg-dot3" />
        <div className="blogs-bg-dot blogs-bg-dot4" />
        <div className="blogs-bg-dot blogs-bg-dot5" />
      </div>
      <Container size="md" className="blog-detail-container">
        <Button
          variant="subtle"
          leftSection={<IconArrowLeft size={18} />}
          onClick={() => navigate(-1)}
          mb="xl"
        >
          Back to Blogs
        </Button>
        <Image
          src={blog.thumbnail}
          alt={blog.title}
          radius="lg"
          className="blog-detail-image"
          style={{ marginBottom: 40 }}
        />
        <Stack gap={32} mt="md">
          <Group gap={12} mb={8}>
            {blog.tags.map((tag) => (
              <Badge key={tag} color="violet" variant="light" radius="sm">
                {tag}
              </Badge>
            ))}
          </Group>
          <Text
            size="2.5rem"
            fw={900}
            lh={1.1}
            mt="sm"
            className="blog-detail-title"
            mb={8}
          >
            {blog.title}
          </Text>
          <Text size="lg" c="dimmed" mb={24}>
            {blog.description}
          </Text>
          <Text size="sm" c="gray.5" mb={32}>
            By {blog.createdBy} •{" "}
            {new Date(blog.createdAt).toLocaleDateString()}
          </Text>
          <Text
            size="lg"
            className="blog-detail-content"
            style={{ whiteSpace: "pre-line", marginTop: 24, marginBottom: 8 }}
          >
            {blog.content}
          </Text>
        </Stack>
      </Container>
    </div>
  );
};

export default BlogDetail;
