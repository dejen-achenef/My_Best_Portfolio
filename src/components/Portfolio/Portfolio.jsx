import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FaGraduationCap,
  FaFileAlt,
  FaBoxes,
  FaHotel,
  FaCarSide,
  FaSchool,
  FaGooglePlay,
  FaGlobe,
  FaArrowRight,
} from "react-icons/fa";
import "./Portfolio.css";

const ICONS = {
  futurex: FaGraduationCap,
  dms: FaFileAlt,
  inventory: FaBoxes,
  hotel: FaHotel,
  raha: FaCarSide,
  ruhama: FaSchool,
};

const projects = [
  {
    id: "futurex",
    name: "FutureX",
    tagline: "Education Platform · Mobile & Desktop",
    tone: "gold",
    description:
      "Flutter mobile and desktop apps for one of Ethiopia's leading education platforms — 200,000+ downloads and 150,000+ monthly active users, backed by a nine-service backend.",
    tags: ["Flutter", "Node.js", "FastAPI", "Django", "PostgreSQL"],
    categories: ["mobile"],
    badges: ["200K+ downloads"],
    links: [
      {
        type: "play",
        label: "Google Play",
        url: "https://play.google.com/store/apps/details?id=com.inspireethiopia.net.futurexappversion2&hl=en",
      },
    ],
  },
  {
    id: "inventory",
    name: "YT Gebeya",
    tagline: "AI Inventory · Multi-tenant SaaS",
    tone: "blue",
    description:
      "AI-powered, multi-tenant SaaS inventory management with a full web marketplace and a Flutter mobile app featuring barcode scanning.",
    tags: ["Go", "React", "Flutter", "PostgreSQL", "Redis", "AI"],
    categories: ["saas", "mobile"],
    badges: ["Multi-tenant", "AI"],
    links: [{ type: "web", label: "ytgebeya.com", url: "https://ytgebeya.com" }],
  },
  {
    id: "dms",
    name: "YT Sened",
    tagline: "AI Document Management",
    tone: "gold",
    description:
      "AI-powered document management system with on-device scanning — a web platform plus a Flutter mobile scanner app (YT Scanner) on Google Play.",
    tags: ["Go", "React", "Flutter", "PostgreSQL", "Redis", "AI"],
    categories: ["saas", "mobile"],
    badges: ["AI"],
    links: [
      { type: "web", label: "ytsened.com", url: "https://ytsened.com" },
      {
        type: "play",
        label: "YT Scanner",
        url: "https://play.google.com/store/apps/details?id=com.yttechnologies.ytscanner",
      },
    ],
  },
  {
    id: "raha",
    name: "Raha",
    tagline: "Ride-hailing · Passenger & Driver",
    tone: "blue",
    description:
      "A complete ride-hailing platform with dedicated Passenger and Driver apps — real-time location tracking, ride matching and dispatch, trip management, and payments.",
    tags: ["Flutter", "Node.js", "Express", "PostgreSQL"],
    categories: ["mobile"],
    badges: ["2 apps"],
    links: [
      {
        type: "play",
        label: "Passenger",
        url: "https://play.google.com/store/apps/details?id=com.raha.rahaPassenger",
      },
      {
        type: "play",
        label: "Driver",
        url: "https://play.google.com/store/apps/details?id=com.trust.rahaDriver",
      },
    ],
  },
  {
    id: "hotel",
    name: "YT Engida",
    tagline: "Hotel Management · Multi-tenant SaaS",
    tone: "gold",
    description:
      "Multi-tenant SaaS hotel-management platform handling bookings, rooms, guests, and day-to-day operations across multiple properties.",
    tags: ["Go", "React", "PostgreSQL", "Redis"],
    categories: ["saas"],
    badges: ["Multi-tenant"],
    links: [{ type: "web", label: "ytengida.com", url: "https://ytengida.com" }],
  },
  {
    id: "ruhama",
    name: "School of Ruhama",
    tagline: "School Management · 4 Portals",
    tone: "blue",
    description:
      "A full school-management system with four dedicated portals — teacher, student, parent, and staff — plus a Flutter mobile app, built for a private client.",
    tags: ["NestJS", "React", "Flutter", "PostgreSQL", "Redis"],
    categories: ["saas", "mobile"],
    badges: ["4 portals"],
    links: [
      { type: "web", label: "ruhamaschool.com", url: "https://ruhamaschool.com" },
    ],
  },
];

const FILTERS = [
  { key: null, label: "All" },
  { key: "saas", label: "SaaS Platforms" },
  { key: "mobile", label: "Mobile Apps" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
  },
};

const Portfolio = () => {
  const [selected, setSelected] = useState(null);

  const filtered =
    selected === null
      ? projects
      : projects.filter((p) => p.categories.includes(selected));

  return (
    <section id="portfolio" className="pf-section">
      <div className="pf-glow" aria-hidden="true" />

      <div className="container">
        <motion.div
          className="pf-header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          <motion.h4 className="pf-subtitle" variants={itemVariants}>
            Selected Work
          </motion.h4>
          <motion.h2 className="pf-title" variants={itemVariants}>
            Products I&apos;ve <span className="pf-title-grad">Shipped</span>
          </motion.h2>
          <motion.p className="pf-desc" variants={itemVariants}>
            Live platforms and apps serving real users across education,
            logistics, healthcare, and commerce.
          </motion.p>
        </motion.div>

        <div className="pf-filters">
          {FILTERS.map((f) => (
            <button
              key={f.label}
              className={`pf-filter ${selected === f.key ? "is-active" : ""}`}
              onClick={() => setSelected(f.key)}
            >
              {f.label}
            </button>
          ))}
        </div>

        <motion.div
          className="pf-grid"
          key={selected ?? "all"}
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          {filtered.map((project) => {
            const Icon = ICONS[project.id] || FaGlobe;
            return (
              <motion.article
                key={project.id}
                className={`pf-card tone-${project.tone}`}
                variants={itemVariants}
                whileHover={{ y: -8 }}
              >
                <div className="pf-card-cover">
                  <span className="pf-card-icon">
                    <Icon />
                  </span>
                  <div className="pf-card-badges">
                    {project.badges.map((b) => (
                      <span key={b} className="pf-badge">
                        {b}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pf-card-body">
                  <span className="pf-card-tagline">{project.tagline}</span>
                  <h3 className="pf-card-name">{project.name}</h3>
                  <p className="pf-card-desc">{project.description}</p>

                  <div className="pf-card-tags">
                    {project.tags.map((t) => (
                      <span key={t} className="pf-tag">
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="pf-card-links">
                    {project.links.map((link) => (
                      <a
                        key={link.url + link.label}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`pf-link ${
                          link.type === "play" ? "pf-link-play" : ""
                        }`}
                      >
                        <span className="pf-link-icon">
                          {link.type === "play" ? <FaGooglePlay /> : <FaGlobe />}
                        </span>
                        {link.label}
                      </a>
                    ))}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </motion.div>

        <motion.div
          className="pf-footer"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <p className="pf-footer-text">
            Have a product in mind? Let&apos;s build it.
          </p>
          <a href="#contact" className="pf-footer-cta">
            Start a project
            <FaArrowRight />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Portfolio;
