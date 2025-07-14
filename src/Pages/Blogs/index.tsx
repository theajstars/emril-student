import React from "react";
import { useNavigate } from "react-router-dom";
import { BlogProps } from "../../Lib/types";
import {
  Card,
  Container,
  Group,
  Text,
  Badge,
  Image,
  Stack,
  Button,
  Title,
} from "@mantine/core";
import { IconArrowRight } from "@tabler/icons-react";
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
  {
    id: "3",
    title: "Mastering Focus in a Distracted World",
    description: "Practical tips to help you stay focused and productive.",
    thumbnail:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
    content: `Focus is a superpower in today's world. Learn how to:
- Minimize distractions
- Set clear goals
- Use the Pomodoro technique
- Take mindful breaks

Stay sharp and achieve more!`,
    tags: ["Focus", "Productivity"],
    createdAt: Date.now() - 1000 * 60 * 60 * 24 * 10,
    createdBy: "Alex Lee",
  },
];

const Blog: React.FC = () => {
  const navigate = useNavigate();
  return (
    <div className="blogs-bg">
      <div className="blogs-bg-dots">
        <div className="blogs-bg-dot blogs-bg-dot1" />
        <div className="blogs-bg-dot blogs-bg-dot2" />
        <div className="blogs-bg-dot blogs-bg-dot3" />
        <div className="blogs-bg-dot blogs-bg-dot4" />
        <div className="blogs-bg-dot blogs-bg-dot5" />
      </div>
      <Container size="lg" className="blogs-container">
        <Title order={1} className="blogs-title" ta="center" mb={40}>
          Our Blog
        </Title>
        <Group gap={32} align="stretch" justify="center" wrap="wrap">
          {blogs.map((blog) => (
            <Card
              key={blog.id}
              className="blog-card"
              radius="xl"
              shadow="xl"
              withBorder
              style={{
                maxWidth: 370,
                minWidth: 320,
                flex: "1 1 320px",
                cursor: "pointer",
                background: "rgba(255,255,255,0.98)",
                transition: "box-shadow 0.2s",
              }}
              onClick={() => navigate(`/blog/${blog.id}`)}
            >
              <Image
                src={blog.thumbnail}
                alt={blog.title}
                height={180}
                radius="lg"
                className="blog-card-image"
              />
              <Stack gap="xs" mt="md">
                <Group gap="xs">
                  {blog.tags.map((tag) => (
                    <Badge key={tag} color="violet" variant="light" radius="sm">
                      {tag}
                    </Badge>
                  ))}
                </Group>
                <Text size="xl" fw={800} lh={1.2} className="blog-card-title">
                  {blog.title}
                </Text>
                <Text size="sm" c="dimmed" mb="xs" lineClamp={2}>
                  {blog.description}
                </Text>
                <Text size="xs" c="gray.5" mb="xs">
                  By {blog.createdBy} •{" "}
                  {new Date(blog.createdAt).toLocaleDateString()}
                </Text>
                <Button
                  variant="gradient"
                  gradient={{ from: "violet", to: "blue", deg: 90 }}
                  rightSection={<IconArrowRight size={18} />}
                  mt="sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/blog/${blog.id}`);
                  }}
                  radius="xl"
                  size="md"
                  style={{ fontWeight: 700 }}
                >
                  Read More
                </Button>
              </Stack>
            </Card>
          ))}
        </Group>
      </Container>
    </div>
  );
};

export default Blog;
