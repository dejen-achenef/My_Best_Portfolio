import React from "react";
import { motion } from "framer-motion";
import ExperienceCard from "./ExperienceCard";
import styles from "./Experience.module.css";

const Experience = () => {
  const experiences = [
    {
      date: "02/2023 – Present",
      company: "Freelance",
      role: "Freelance Software Engineer",
      location: "Remote",
      achievements: [
        "Design, develop, and deliver high-quality software for a variety of clients, focusing on performance, scalability, and maintainable architecture — translating business requirements into robust backends, optimized APIs and databases, and modern front-end interfaces.",
        "School of Ruhama (ruhamaschool.com): built a full school-management system with NestJS, React, PostgreSQL, and Redis, plus a Flutter mobile app and four dedicated portals for teachers, students, parents, and staff.",
        "Grand General Hospital: built a large hospital-management system with an AI layer that analyzes lab and radiology results, summarizes them, and assists within each module — taking actions automatically when needed.",
        "Ensure code quality through testing, reviews, and automation, combining hands-on development with strategic planning to help clients hit their goals.",
      ],
      techStack: ["NestJS", "React", "Flutter", "Go", "PostgreSQL", "Redis", "AI"],
    },
    {
      date: "11/2024 – 11/2026",
      company: "YT Technologies Plc",
      role: "Full Stack Software Engineer",
      location: "Remote",
      achievements: [
        "Built an AI-powered, multi-tenant SaaS Inventory Management System (marketplace: ytgebeya.com) with a Go + React stack, PostgreSQL and Redis, and a Flutter mobile app featuring barcode scanning alongside full web functionality.",
        "Built an AI-powered Document Management System (ytsened.com) — Go backend, React web, PostgreSQL and Redis, plus a Flutter mobile app for on-device document scanning.",
        "Built a Hospital Management System with NestJS, React, PostgreSQL, and Redis, integrating HL7 for healthcare data interoperability.",
        "Built a multi-tenant Logistics Management platform with physical GPS-device integration and AI (Go, React, PostgreSQL, Redis) plus an AI-assisted React Native driver app; and an Insurance Management System (Go + React with a React Native mobile app).",
        "Built a full ride-hailing and delivery system on an event-driven Go monolith, with Flutter apps for riders and drivers.",
      ],
      techStack: ["Go", "NestJS", "React", "React Native", "Flutter", "PostgreSQL", "Redis", "AI"],
      links: [
        {
          type: "play",
          label: "YT Scanner (DMS) on Google Play",
          url: "https://play.google.com/store/apps/details?id=com.yttechnologies.ytscanner",
        },
        { type: "web", label: "ytgebeya.com", url: "https://ytgebeya.com" },
        { type: "web", label: "ytsened.com", url: "https://ytsened.com" },
      ],
    },
    {
      date: "08/2025 – 07/2026",
      company: "Trust Technology Plc",
      role: "Full Stack Software Engineer",
      location: "On-site",
      achievements: [
        "Co-designed and built Raha, a complete ride-hailing platform — Passenger and Driver mobile apps in Flutter with ride requests, real-time location tracking, trip management, payments, push notifications, ratings, and ride history.",
        "Co-developed Raha's backend on a two-engineer team using Node.js and Express — scalable REST APIs and core logic for authentication, ride matching and dispatch, trip lifecycle, payments, notifications, and real-time communication.",
        "Designed and built a Smart LMS with NestJS and n8n workflow automation — a role-based platform for students, teachers, parents, class managers, and school admins, automating Telegram notifications, reminders, and academic updates.",
      ],
      techStack: ["Flutter", "Node.js", "Express", "NestJS", "n8n", "PostgreSQL"],
    },
    {
      date: "03/2023 – 05/2026",
      company: "FutureX Education Consultancy",
      role: "Full Stack Software Engineer",
      location: "Remote",
      achievements: [
        "Developed and optimized the Flutter mobile app (plus a desktop application) for FutureX — one of Ethiopia's leading education platforms with 200,000+ downloads and 150,000+ monthly active users on Android and iOS — with clean architecture, efficient state management, caching, pagination, and auth that stayed stable under heavy traffic.",
        "Designed a scalable backend of nine domain-based services using Node.js (Express), FastAPI, and Django — secure REST APIs for auth, users, tutors, courses, content, payments, notifications, analytics, and administration.",
        "Built a role-based admin dashboard with fine-grained access control for managing students, tutors, content, subscriptions, payments, settings, reports, and analytics.",
        "Integrated the Flutter app with the multi-service backend via JWT-secured REST APIs, with data synchronization and caching strategies to keep 150,000+ MAU fast and highly available.",
      ],
      techStack: ["Flutter", "Node.js", "Express", "FastAPI", "Django", "PostgreSQL", "JWT"],
      links: [
        {
          type: "play",
          label: "FutureX on Google Play",
          url: "https://play.google.com/store/apps/details?id=com.inspireethiopia.net.futurexappversion2&hl=en",
        },
      ],
    },
    {
      date: "03/2025 – 10/2025",
      company: "Habeshacode Software Company",
      role: "Full Stack Software Engineer",
      location: "Addis Ababa, Ethiopia",
      achievements: [
        "Built an AI-powered Property Management system for managing properties, tenants, leases, and payments — Go/Node.js backend, React frontend, with PostgreSQL and Redis for storage and caching.",
        "Built a multi-tenant content management platform — Go microservices for backend APIs, Node.js/Express for content delivery and notifications, and a React dashboard with role-based access for admins, editors, and viewers; PostgreSQL and Redis for storage and caching.",
        "Built a real-time fleet management and logistics system — high-performance route calculations in Go, Express APIs for mobile integration, and WebSocket live location updates, with a React dashboard providing interactive maps and analytics.",
      ],
      techStack: ["Go", "Node.js", "Express", "React", "PostgreSQL", "Redis", "WebSockets", "AI"],
    },
    {
      date: "01/2024 – 02/2025",
      company: "Orizen Technology",
      role: "Full Stack Software Engineer",
      location: "Addis Ababa, Ethiopia",
      achievements: [
        "Designed and built a multi-tenant LMS SaaS — Django/DRF backend with tenant-based architecture and role-based access for admins, teachers, and students, plus video progress tracking, examinations, and grading; Celery + Redis for async processing; React frontend; Dockerized deployment.",
        "Built a complete e-learning platform — course and lesson management, enrollments, quizzes, progress tracking, and certificates; NestJS backend with a React frontend, PostgreSQL, and Redis.",
        "Built a real-time trading and analytics platform — FastAPI backend with WebSocket live market updates, automated alerts and report generation, and a Next.js dashboard with real-time charts and data visualization (PostgreSQL, Redis, Celery, Docker).",
        "Built a telehealth platform with live doctor–patient video consultations on a Flutter app — patients book appointments while doctors set availability and pricing; Go backend with self-hosted Jitsi powering the real-time video.",
      ],
      techStack: ["NestJS", "Django", "FastAPI", "Go", "Next.js", "React", "Flutter", "PostgreSQL", "Redis", "Celery", "Docker", "Jitsi"],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <section id="experience" className={styles.experienceSection}>
      <div className={styles.experienceContainer}>
        <motion.div
          className={styles.sectionHeader}
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          <motion.h4 className={styles.sectionSubtitle} variants={itemVariants}>
            Career Journey
          </motion.h4>
          <motion.h2 className={styles.sectionTitle} variants={itemVariants}>
            Professional <span className={styles.gradientText}>Experience</span>
          </motion.h2>
          <motion.p className={styles.experienceSubtext} variants={itemVariants}>
            A timeline of my professional growth and achievements
          </motion.p>
        </motion.div>

        <div className={styles.experienceGrid}>
          {experiences.map((experience, index) => (
            <ExperienceCard
              key={`${experience.company}-${experience.role}-${index}`}
              date={experience.date}
              company={experience.company}
              role={experience.role}
              location={experience.location}
              achievements={experience.achievements}
              techStack={experience.techStack}
              links={experience.links}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
