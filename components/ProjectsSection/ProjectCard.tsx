"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GitBranch, ExternalLink, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";



export type MediaType = "IMAGE" | "VIDEO";

export interface Media {
  id: string;
  type: MediaType;
  url: string;
}

export interface Project {
  id: string;
  title: string;
  shortTitle: string;
  shortDescription: string;
  category: string;
  techs: string[];
  media: Media[];
  github?: string;
  live?: string;
  date: string;
  description: string;
}

export const skills = [
  { name: "React", category: "Frontend" },
  { name: "Next.js", category: "Frontend" },
  { name: "TypeScript", category: "Language" },
  { name: "TailwindCSS", category: "Styling" },
  { name: "Node.js", category: "Backend" },
  { name: "Python", category: "Language" },
  { name: "PostgreSQL", category: "Database" },
  { name: "Prisma", category: "ORM" },
  { name: "Docker", category: "DevOps" },
  { name: "AI Tools", category: "AI/ML" },
  { name: "GraphQL", category: "API" },
  { name: "AWS", category: "Cloud" },
  { name: "Framer Motion", category: "Animation" },
  { name: "Vercel", category: "Deployment" },
  { name: "Git", category: "Version Control" },
  { name: "REST API", category: "API" },
];

export const projects: Project[] = [
  {
    id: "1",
    title: "AI Chat Assistant",
    shortTitle: "AI Chat",
    shortDescription: "Conversational AI built with Next.js and OpenAI API",
    category: "AI",
    techs: ["Next.js", "TypeScript", "OpenAI", "TailwindCSS", "Vercel", "PostgreSQL", "Prisma", "REST API"],
    media: [
      { id: "1-1", type: "IMAGE", url: "https://images.prismic.io/suburbia/Z1NboZbqstJ98Lhl_guy-2.png?auto=format%2Ccompress&height=600&fit=max&w=3840" },
      { id: "1-2", type: "VIDEO", url: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
    ],
    github: "https://github.com/example/ai-chat",
    live: "https://aichat.vercel.app",
    date: "2025-05-01",
    description: `
## Overview
This AI Chat Assistant is a cutting-edge conversational interface powered by OpenAI's GPT models. Built with Next.js 14 and TypeScript for maximum performance and type safety.

## Key Features
- **Real-time conversations** with AI using streaming responses
- **Context-aware** chat history management
- **Beautiful UI** with TailwindCSS and Framer Motion animations
- **Persistent storage** using PostgreSQL and Prisma ORM
- **Optimized performance** with server-side rendering

## Technical Highlights
- Implemented efficient token management to reduce API costs
- Used React Server Components for improved performance
- Created custom hooks for chat state management
- Deployed on Vercel with automatic CI/CD pipeline

## Challenges & Solutions
One major challenge was handling long-running API requests. I solved this by implementing a streaming response system that provides real-time feedback to users.
    `,
  },
  {
    id: "2",
    title: "E-Commerce Platform",
    shortTitle: "ShopHub",
    shortDescription: "Full-featured online store with cart and checkout",
    category: "Web",
    techs: ["React", "Node.js", "Express", "MongoDB", "Stripe", "Docker", "AWS", "TailwindCSS"],
    media: [
      { id: "2-1", type: "IMAGE", url: "https://images.prismic.io/suburbia/Z1NboZbqstJ98Lhl_guy-1.png?auto=format%2Ccompress&height=600&fit=max&w=3840" },
      { id: "2-2", type: "VIDEO", url: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
    ],
    github: "https://github.com/example/shophub",
    live: "https://shophub.example.com",
    date: "2025-03-15",
    description: `
## Overview
A complete e-commerce solution with advanced features like real-time inventory management, secure payment processing, and an intuitive admin dashboard.

## Key Features
- **Secure payments** via Stripe integration
- **Real-time inventory** tracking
- **Admin dashboard** for product management
- **Shopping cart** with persistent state
- **Order tracking** and email notifications

## Architecture
Built using microservices architecture with separate services for authentication, products, orders, and payments. All services are containerized with Docker and deployed on AWS ECS.

## Performance Optimizations
- Implemented Redis caching for product catalog
- Used CDN for static assets
- Optimized database queries with proper indexing
- Lazy loading for images and components
    `,
  },
  {
    id: "3",
    title: "Fitness Tracker Mobile App",
    shortTitle: "FitTrack",
    shortDescription: "Track workouts, calories, and health metrics",
    category: "Mobile",
    techs: ["React Native", "TypeScript", "Firebase", "Redux", "Expo"],
    media: [
      { id: "3-1", type: "IMAGE", url: "https://images.prismic.io/suburbia/Z1NboZbqstJ98Lhl_guy-3.png?auto=format%2Ccompress&height=600&fit=max&w=3840" },
    ],
    date: "2025-01-20",
    description: `
## Overview
A comprehensive fitness tracking application that helps users monitor their workouts, nutrition, and overall health metrics.

## Key Features
- **Workout logging** with exercise library
- **Calorie tracking** with nutrition database
- **Progress charts** and analytics
- **Goal setting** and achievement tracking
- **Social features** to connect with friends

## Technical Stack
Built with React Native and TypeScript for cross-platform compatibility. Uses Firebase for authentication, real-time database, and cloud storage.

## User Experience
Designed with a focus on simplicity and ease of use. The app features smooth animations powered by React Native Reanimated and an intuitive navigation system.
    `,
  },
  {
    id: "4",
    title: "Real-Time Collaboration Tool",
    shortTitle: "CollabSpace",
    shortDescription: "Team workspace with live editing and chat",
    category: "Web",
    techs: ["Next.js", "WebSocket", "PostgreSQL", "Prisma", "TailwindCSS", "Redis"],
    media: [
      { id: "4-1", type: "VIDEO", url: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
    ],
    github: "https://github.com/example/collabspace",
    date: "2024-12-10",
    description: `
## Overview
A real-time collaboration platform that enables teams to work together seamlessly with live editing, instant messaging, and video calls.

## Key Features
- **Live document editing** with operational transformation
- **Real-time chat** with typing indicators
- **Video conferencing** integration
- **File sharing** and version control
- **Team permissions** and roles

## Technical Implementation
Uses WebSocket connections for real-time communication and implements operational transformation for conflict-free collaborative editing.
    `,
  },
  {
    id: "5",
    title: "Portfolio Generator",
    shortTitle: "PortfolioAI",
    shortDescription: "AI-powered portfolio website builder",
    category: "AI",
    techs: ["Next.js", "OpenAI", "TypeScript", "Vercel", "TailwindCSS"],
    media: [
      { id: "5-1", type: "IMAGE", url: "https://images.prismic.io/suburbia/Z1NboZbqstJ98Lhl_guy-4.png?auto=format%2Ccompress&height=600&fit=max&w=3840" },
    ],
    live: "https://portfolioai.vercel.app",
    date: "2024-11-05",
    description: `
## Overview
An innovative tool that uses AI to generate beautiful portfolio websites based on user input and preferences.

## Key Features
- **AI-generated layouts** based on industry and style preferences
- **Automatic content suggestions** for project descriptions
- **One-click deployment** to Vercel
- **SEO optimization** built-in
- **Responsive design** for all devices

## AI Integration
Leverages GPT-4 to analyze user data and generate optimal portfolio structures, color schemes, and content suggestions.
    `,
  },
  {
    id: "6",
    title: "Weather Dashboard",
    shortTitle: "WeatherPro",
    shortDescription: "Beautiful weather app with forecasts and alerts",
    category: "Web",
    techs: ["React", "TypeScript", "Weather API", "Chart.js", "TailwindCSS"],
    media: [
      { id: "6-1", type: "IMAGE", url: "https://images.prismic.io/suburbia/Z1NboZbqstJ98Lhl_guy-5.png?auto=format%2Ccompress&height=600&fit=max&w=3840" },
    ],
    github: "https://github.com/example/weatherpro",
    live: "https://weatherpro.example.com",
    date: "2024-10-15",
    description: `
## Overview
A modern weather dashboard that provides detailed forecasts, severe weather alerts, and beautiful data visualizations.

## Key Features
- **7-day forecasts** with hourly breakdowns
- **Severe weather alerts** and notifications
- **Interactive maps** with radar and satellite imagery
- **Historical data** and climate trends
- **Multiple location** tracking

## Data Visualization
Uses Chart.js to create beautiful, interactive charts showing temperature trends, precipitation, and other weather metrics.
    `,
  },
];

export const categories = ["All", "Web", "AI", "Mobile"];


interface ProjectCardProps {
  project: Project;
  index: number;
}



const ProjectCard = ({ project, index }: ProjectCardProps) => {
  const [currentMediaIndex, setCurrentMediaIndex] = useState(0);
  const [showAllTechs, setShowAllTechs] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  const displayedTechs = showAllTechs
    ? project.techs
    : project.techs.slice(0, 5);
  const hasMoreTechs = project.techs.length > 5;

  const nextMedia = () => {
    setCurrentMediaIndex((prev) =>
      prev === project.media.length - 1 ? 0 : prev + 1
    );
  };

  const prevMedia = () => {
    setCurrentMediaIndex((prev) =>
      prev === 0 ? project.media.length - 1 : prev - 1
    );
  };

  useEffect(() => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const scrollAmount = currentMediaIndex * container.offsetWidth;
      container.scrollTo({ left: scrollAmount, behavior: "smooth" });
    }
  }, [currentMediaIndex]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Card className="bg-neutral-900 border border-neutral-800 hover:border-primary/50 rounded-2xl overflow-hidden h-full flex flex-col group transition-all duration-300 shadow-lg">
        {/* Media Carousel */}
        <div className="relative aspect-video overflow-hidden">
          <div ref={scrollContainerRef} className="flex overflow-x-hidden">
            {project.media.map((media: Media) => (
              <div key={media.id} className="w-full h-full flex-shrink-0">
                {media.type === "IMAGE" ? (
                  <Image
                    src={media.url}
                    alt={project.title}
                    width={800}
                    height={450}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <iframe
                    src={media.url}
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                )}
              </div>
            ))}
          </div>

          {/* Navigation buttons */}
          {project.media.length > 1 && (
            <>
              <Button
                onClick={prevMedia}
                className="absolute cursor-pointer left-2 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-black/80 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <ChevronLeft className="w-5 h-5" />
              </Button>
              <Button
                onClick={nextMedia}
                className="absolute  cursor-pointer right-2 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-black/80 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <ChevronRight className="w-5 h-5" />
              </Button>

              {/* Dots indicator */}
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-2">
                {project.media.map((_, idx) => (
                  <div
                    key={idx}
                    onClick={() => setCurrentMediaIndex(idx)}
                    className={`cursor-pointer w-2 h-2 rounded-full transition-all ${
                      idx === currentMediaIndex
                        ? "bg-white w-5"
                        : "bg-neutral-500/50"
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {/* Content */}
        <div className="p-6 flex flex-col flex-1 text-gray-200">
          <Badge variant="secondary" className="bg-gray-700/70 text-gray-200 w-fit mb-3">
            {project.category}
          </Badge>

          <h3 className="text-2xl font-bold text-white mb-2">
            {project.title}
          </h3>
          <p className="text-gray-400 mb-4 flex-1">
            {project.shortDescription}
          </p>

          {/* Tech stack */}
          <div className="flex flex-wrap gap-2 mb-4">
            {displayedTechs.map((tech) => (
              <Badge
                key={tech}
                variant="outline"
                className="border-gray-600 text-gray-300"
              >
                {tech}
              </Badge>
            ))}
            {hasMoreTechs && !showAllTechs && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowAllTechs(true)}
                className="h-6 px-2 text-xs text-gray-400 hover:text-white"
              >
                + More
              </Button>
            )}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3 pt-4 border-t border-gray-800">
            {project.github && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => window.open(project.github, "_blank")}
                className="text-gray-400 hover:text-white"
              >
                <GitBranch className="w-4 h-4" />
              </Button>
            )}
            {project.live && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => window.open(project.live, "_blank")}
                className="text-gray-400 hover:text-white"
              >
                <ExternalLink className="w-4 h-4" />
              </Button>
            )}
            <Button
              variant="default"
              size="sm"
              onClick={() => router.push(`/project/${project.id}`)}
              className="ml-auto bg-white text-black hover:bg-gray-200"
            >
              View Details
            </Button>
          </div>
        </div>
      </Card>
    </motion.div>
  );
};

export default ProjectCard;
