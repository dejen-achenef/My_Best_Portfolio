import React from "react";
import { motion } from "framer-motion";
import {
  FiCode,
  FiDatabase,
  FiShield,
  FiTool,
  FiServer,
  FiCpu,
  FiSmartphone,
} from "react-icons/fi";
import styles from "./Services.module.css";

const Services = () => {
  const services = [
    {
      icon: <FiCode />,
      title: "Web & Backend Development",
      tech: [
        "React",
        "Next.js",
        "Node.js",
        "NestJS",
        "Express",
        "Go",
        "Django",
        "FastAPI",
        "TypeScript",
        "Prisma",
      ],
      description:
        "Beautiful, responsive web apps with robust, scalable backends and clean APIs.",
    },
    {
      icon: <FiSmartphone />,
      title: "Mobile Application Development",
      tech: ["Flutter", "React Native", "Dart", "Firebase", "Supabase"],
      description:
        "Cross-platform mobile apps with native performance and solid backend services.",
    },
    {
      icon: <FiCpu />,
      title: "System Architecture",
      tech: [
        "Microservices",
        "Event-Driven",
        "Monolith",
        "REST",
        "GraphQL",
        "WebSockets",
        "Rust",
      ],
      description:
        "Scalable, maintainable system designs built to grow with your product.",
    },
    {
      icon: <FiDatabase />,
      title: "Database Design",
      tech: ["PostgreSQL", "MySQL", "MongoDB", "Redis"],
      description:
        "Optimized database structures and caching for performance and reliability.",
    },
    {
      icon: <FiServer />,
      title: "Cloud & Automation",
      tech: ["AWS", "Docker", "GCP", "CI/CD", "n8n"],
      description:
        "Cloud-native deployments, containerization, and workflow automation.",
    },
    {
      icon: <FiShield />,
      title: "Maintenance & Security",
      tech: ["JWT", "OAuth", "Encryption", "Testing", "Optimization"],
      description:
        "Ongoing support, performance tuning, and robust security for your data and users.",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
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
    <section id="services" className={styles.servicesSection}>
      <div className={styles.servicesContainer}>
        <motion.div
          className={styles.sectionHeader}
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          <motion.h4 className={styles.sectionSubtitle} variants={itemVariants}>
            What I Offer
          </motion.h4>
          <motion.h2 className={styles.sectionTitle} variants={itemVariants}>
            Professional <span className={styles.gradientText}>Services</span>
          </motion.h2>
          <motion.p className={styles.serviceSubtext} variants={itemVariants}>
            Comprehensive solutions for your software development lifecycle
          </motion.p>
        </motion.div>

        <motion.div
          className={styles.servicesGrid}
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              className={styles.serviceCard}
              variants={itemVariants}
              whileHover={{
                y: -10,
                boxShadow: "0 15px 30px rgba(74, 144, 226, 0.2)",
              }}
            >
              <div className={styles.cardContent}>
                <div className={styles.iconWrapper}>{service.icon}</div>
                <h3>{service.title}</h3>
                <p className={styles.serviceDescription}>
                  {service.description}
                </p>
                <div className={styles.techStack}>
                  {service.tech.map((tech, techIndex) => (
                    <motion.span key={techIndex} whileHover={{ scale: 1.05 }}>
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
