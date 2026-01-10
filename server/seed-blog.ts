import { db } from "./db";
import { blogPosts } from "../shared/schema";

const samplePosts = [
  {
    title: "Understanding Anxiety: A Complete Guide to Managing Your Mental Health",
    slug: "understanding-anxiety-complete-guide",
    excerpt: "Anxiety is one of the most common mental health conditions, affecting millions worldwide. Learn about its causes, symptoms, and effective strategies for management.",
    content: "Anxiety is a natural response to stress, but when it becomes overwhelming and interferes with daily life, it may indicate an anxiety disorder...",
    category: "Mental Health",
    imageUrl: "/placeholder-relaxed-woman.jpg",
    author: "Avanya Singh",
    readTime: "8 min read",
    published: true,
  },
  {
    title: "How to Handle Stress in Daily Life",
    slug: "handle-stress-daily-life",
    excerpt: "Learn practical techniques to manage stress and maintain balance.",
    content: "Stress is an inevitable part of life, but how we respond to it makes all the difference...",
    category: "Stress Management",
    imageUrl: "/placeholder-woman-working.jpg",
    author: "Avanya Singh",
    readTime: "5 min read",
    published: true,
  },
  {
    title: "Building Stronger Relationships",
    slug: "building-stronger-relationships",
    excerpt: "Tips for improving communication with your loved ones.",
    content: "Strong relationships are built on trust, communication, and mutual respect...",
    category: "Relationships",
    imageUrl: "/placeholder-mother-daughter.jpg",
    author: "Avanya Singh",
    readTime: "6 min read",
    published: true,
  },
  {
    title: "The Power of Mindfulness",
    slug: "power-of-mindfulness",
    excerpt: "Discover how mindfulness can transform your mental health.",
    content: "Mindfulness is the practice of being present in the moment without judgment...",
    category: "Mindfulness",
    imageUrl: "/placeholder-couple.jpg",
    author: "Avanya Singh",
    readTime: "4 min read",
    published: true,
  },
];

async function seed() {
  console.log("Seeding blog posts...");
  
  for (const post of samplePosts) {
    await db.insert(blogPosts).values(post).onConflictDoNothing();
  }
  
  console.log("Blog posts seeded successfully!");
  process.exit(0);
}

seed().catch((error) => {
  console.error("Error seeding database:", error);
  process.exit(1);
});
