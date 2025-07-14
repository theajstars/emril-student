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
  ActionIcon,
} from "@mantine/core";
import { IconArrowRight } from "@tabler/icons-react";
import "./styles.scss";
import { LogoSmall, ValidIDLength } from "../../Lib/data";
import { generateRandomString } from "../../Lib/methods";

// Dummy blog data for demo (replace with real fetch in production)
const blogs: BlogProps[] = [
  {
    id: generateRandomString(ValidIDLength),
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
    id: generateRandomString(ValidIDLength),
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
    id: generateRandomString(ValidIDLength),
    title: "Mastering Focus in a Distracted World",
    description: "Practical tips to help you stay focused and productive.",
    thumbnail:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
    content: `Focus is a superpower in today's world. Learn how to:\n- Minimize distractions\n- Set clear goals\n- Use the Pomodoro technique\n- Take mindful breaks\n\nStay sharp and achieve more!`,
    tags: ["Focus", "Productivity"],
    createdAt: Date.now() - 1000 * 60 * 60 * 24 * 10,
    createdBy: "Alex Lee",
  },
  {
    id: generateRandomString(ValidIDLength),
    title: "Design Thinking for Everyday Life",
    description:
      "How to use design thinking to solve daily challenges creatively.",
    thumbnail:
      "https://images.unsplash.com/photo-1465101178521-c1a9136a3b99?auto=format&fit=crop&w=800&q=80",
    content: `Design thinking isn't just for designers. Learn how to apply its principles to everyday problems and unlock your creative potential.\n\n- Empathize\n- Define\n- Ideate\n- Prototype\n- Test\n\nStart thinking like a designer today!`,
    tags: ["Design", "Creativity", "Problem Solving"],
    createdAt: Date.now() - 1000 * 60 * 60 * 24 * 12,
    createdBy: "Maria Gomez",
  },
  {
    id: generateRandomString(ValidIDLength),
    title: "Building Resilience: Bouncing Back from Setbacks",
    description:
      "Strategies to help you recover and grow from life's challenges.",
    thumbnail:
      "https://images.unsplash.com/photo-1503676382389-4809596d5290?auto=format&fit=crop&w=800&q=80",
    content: `Resilience is the key to long-term success. Discover how to build it through mindset, habits, and support systems.\n\n- Embrace change\n- Learn from failure\n- Cultivate optimism\n- Build strong relationships\n\nBounce back stronger!`,
    tags: ["Resilience", "Mindset", "Growth"],
    createdAt: Date.now() - 1000 * 60 * 60 * 24 * 15,
    createdBy: "Samuel Osei",
  },
  {
    id: generateRandomString(ValidIDLength),
    title: "The Science of Better Sleep",
    description: "Unlock your brain's full potential by improving your sleep.",
    thumbnail:
      "https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=800&q=80",
    content: `Sleep is essential for learning and memory. Learn science-backed tips for better rest:\n\n- Keep a regular schedule\n- Limit screens before bed\n- Create a restful environment\n- Practice relaxation\n\nWake up refreshed and ready to learn!`,
    tags: ["Sleep", "Health", "Science"],
    createdAt: Date.now() - 1000 * 60 * 60 * 24 * 18,
    createdBy: "Dr. Emily Carter",
  },
  {
    id: generateRandomString(ValidIDLength),
    title: "Why You Should Learn to Code",
    description:
      "Coding is the new literacy. Here's why you should start today.",
    thumbnail:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80",
    content: `Coding opens doors in every industry. Learn the basics, build projects, and join a global community.\n\n- Problem solving\n- Creativity\n- Career opportunities\n\nStart your coding journey now!`,
    tags: ["Coding", "Technology", "Careers"],
    createdAt: Date.now() - 1000 * 60 * 60 * 24 * 20,
    createdBy: "Liam Chen",
  },
  {
    id: generateRandomString(ValidIDLength),
    title: "Mindfulness for Students",
    description:
      "Reduce stress and improve focus with simple mindfulness techniques.",
    thumbnail:
      "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=800&q=80",
    content: `Mindfulness can help you manage stress and stay present. Try these techniques:\n\n- Breathing exercises\n- Body scan\n- Mindful walking\n\nPractice daily for best results!`,
    tags: ["Mindfulness", "Wellness", "Focus"],
    createdAt: Date.now() - 1000 * 60 * 60 * 24 * 22,
    createdBy: "Priya Patel",
  },
  {
    id: generateRandomString(ValidIDLength),
    title: "How to Build a Reading Habit",
    description: "Transform your life by reading more books, more often.",
    thumbnail:
      "https://images.unsplash.com/photo-1465101178521-c1a9136a3b99?auto=format&fit=crop&w=800&q=80",
    content: `Reading expands your mind and your opportunities. Build a habit with these tips:\n\n- Set a daily goal\n- Make reading fun\n- Track your progress\n\nHappy reading!`,
    tags: ["Reading", "Habits", "Personal Growth"],
    createdAt: Date.now() - 1000 * 60 * 60 * 24 * 25,
    createdBy: "Olivia Smith",
  },
  {
    id: generateRandomString(ValidIDLength),
    title: "The Art of Asking Questions",
    description:
      "Great questions lead to great answers. Learn how to ask better.",
    thumbnail:
      "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=800&q=80",
    content: `Curiosity is the engine of learning. Master the art of asking questions:\n\n- Be specific\n- Stay open-minded\n- Listen actively\n\nNever stop asking!`,
    tags: ["Curiosity", "Learning", "Communication"],
    createdAt: Date.now() - 1000 * 60 * 60 * 24 * 28,
    createdBy: "Noah Williams",
  },
  {
    id: generateRandomString(ValidIDLength),
    title: "How to Stay Motivated All Semester",
    description: "Keep your energy and enthusiasm high from start to finish.",
    thumbnail:
      "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=800&q=80",
    content: `Motivation can be tough to sustain. Try these strategies:\n\n- Set clear goals\n- Celebrate small wins\n- Find an accountability partner\n\nStay inspired!`,
    tags: ["Motivation", "Students", "Success"],
    createdAt: Date.now() - 1000 * 60 * 60 * 24 * 30,
    createdBy: "Sophia Kim",
  },
  {
    id: generateRandomString(ValidIDLength),
    title: "Balancing School and Life: A Student's Guide",
    description: "Find harmony between your studies and your personal life.",
    thumbnail:
      "https://images.unsplash.com/photo-1503676382389-4809596d5290?auto=format&fit=crop&w=800&q=80",
    content: `Balance is possible! Learn how to:\n\n- Prioritize tasks\n- Schedule downtime\n- Ask for help when needed\n\nYou can do it!`,
    tags: ["Balance", "Student Life", "Wellbeing"],
    createdAt: Date.now() - 1000 * 60 * 60 * 24 * 33,
    createdBy: "David Brown",
  },
  {
    id: generateRandomString(ValidIDLength),
    title: "The Benefits of Learning a New Language",
    description:
      "Open new doors and expand your mind by learning another language.",
    thumbnail:
      "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=800&q=80",
    content: `Learning a language improves memory, empathy, and career prospects. Start with:\n\n- Daily practice\n- Immersive experiences\n- Speaking with natives\n\n¡Buena suerte!`,
    tags: ["Languages", "Brain", "Opportunities"],
    createdAt: Date.now() - 1000 * 60 * 60 * 24 * 36,
    createdBy: "Isabella Rossi",
  },
];

console.log(blogs);
const Blog: React.FC = () => {
  const navigate = useNavigate();
  return (
    <div className="blogs-bg">
      {/* Navbar */}
      <nav className="blogs-navbar">
        <Container size="lg" className="blogs-navbar-content">
          <Group justify="space-between" align="center" h={64}>
            <ActionIcon
              variant="subtle"
              size="xl"
              className="blogs-navbar-logo"
              onClick={() => navigate("/")}
              style={{ borderRadius: 16, overflow: "hidden" }}
              aria-label="Home"
            >
              <img
                src={LogoSmall}
                alt="Logo"
                style={{ height: 44, width: 44, objectFit: "contain" }}
              />
            </ActionIcon>
            <Group gap="md" className="blogs-navbar-links">
              <Button
                variant="outline"
                radius="xl"
                size="md"
                onClick={() => navigate("/login")}
                className="blogs-navbar-btn"
              >
                Login
              </Button>
              <Button
                radius="xl"
                size="md"
                className="blogs-navbar-btn blogs-navbar-cta"
                onClick={() => navigate("/sign-up")}
              >
                Sign Up
              </Button>
            </Group>
          </Group>
        </Container>
      </nav>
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
                flexGrow: 1,
                cursor: "pointer",
                background: "rgba(255,255,255,0.98)",
                transition: "box-shadow 0.2s",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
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
              <div
                style={{ display: "flex", flexDirection: "column", flex: 1 }}
              >
                <Stack gap="xs" mt="md" style={{ flex: 1 }}>
                  <Group gap="xs">
                    {blog.tags.map((tag) => (
                      <Badge
                        key={tag}
                        color="violet"
                        variant="light"
                        radius="sm"
                      >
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
                </Stack>
                <Button
                  variant="gradient"
                  gradient={{ from: "violet", to: "blue", deg: 90 }}
                  rightSection={<IconArrowRight size={18} />}
                  mt="md"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/blog/${blog.id}`);
                  }}
                  radius="xl"
                  size="md"
                  style={{ fontWeight: 700, marginTop: "auto" }}
                >
                  Read More
                </Button>
              </div>
            </Card>
          ))}
        </Group>
      </Container>
    </div>
  );
};

export default Blog;
