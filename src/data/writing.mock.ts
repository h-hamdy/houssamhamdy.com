import type { Article } from "@/features/writing/types";

// Illustrative development fixtures supplied by the owner, not published work.
export const mockArticles: Article[] = [
  { id: "1", slug: "understanding-the-http-protocol", title: "Understanding the HTTP Protocol", description: "A practical look at how HTTP works, its main concepts, and the request-response lifecycle.", publishedAt: "2025-01-12", categories: ["Systems", "Web", "Backend"], readingTime: 10 },
  { id: "2", slug: "a-practical-guide-to-linux-processes", title: "A Practical Guide to Linux Processes", description: "Exploring how processes work in Linux and the essential tools to manage them.", publishedAt: "2024-12-28", categories: ["Systems", "Tools"], readingTime: 8 },
  { id: "3", slug: "building-a-simple-tcp-server-in-c", title: "Building a Simple TCP Server in C", description: "A step-by-step implementation of a minimal TCP server using sockets in C.", publishedAt: "2024-12-10", categories: ["Systems", "Programming", "Backend"], readingTime: 12 },
  { id: "4", slug: "file-descriptors-pipes-and-redirection", title: "File Descriptors, Pipes, and Redirection", description: "Understanding how Unix handles I/O through file descriptors and pipes.", publishedAt: "2024-11-26", categories: ["Systems", "Programming"], readingTime: 9 },
  { id: "5", slug: "getting-started-with-docker", title: "Getting Started with Docker", description: "A concise guide to containerizing applications with Docker.", publishedAt: "2024-11-14", categories: ["Tools", "Backend"], readingTime: 7 },
];
