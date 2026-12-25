import React, { useCallback, useEffect, useState, useRef } from "react";
import {
  FaUser,
  FaMapMarkerAlt,
  FaEnvelope,
  FaPhoneAlt,
  FaDownload,
} from "react-icons/fa";
import { motion, useAnimation } from "framer-motion";
import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";
import "./About.css";

const About = () => {
  const controls = useAnimation();
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

 const handleDownloadCV = () => {
  window.open(
    "https://flowcv.com/resume/2uop2wrj5f2h",
    "_blank",
    "noopener,noreferrer"
  );
};


  const particlesInit = useCallback(async (engine) => {
    await loadFull(engine);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            controls.start("visible");
            animateCounters();
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, [controls]);

  const animateCounters = () => {
    const counters = document.querySelectorAll(".about-stat-number");
    const speed = 50;

    counters.forEach((counter) => {
      const dataCount = counter.getAttribute("data-count");
      if (!dataCount) return;
      
      // Extract numeric value and suffix (e.g., "15+" -> 15 and "+")
      const match = dataCount.toString().match(/(\d+)(.*)/);
      if (!match) {
        counter.innerText = dataCount;
        return;
      }
      
      const target = parseInt(match[1], 10);
      const suffix = match[2] || "";
      
      if (isNaN(target)) {
        counter.innerText = dataCount;
        return;
      }
      
      let count = 0;
      const increment = Math.max(0.1, target / speed);

      const updateCount = () => {
        if (count < target) {
          count = Math.min(count + increment, target);
          const currentCount = Math.ceil(count);
          counter.innerText = currentCount + suffix;
          
          if (count < target) {
            setTimeout(updateCount, 10);
          } else {
            counter.innerText = target + suffix;
          }
        } else {
          counter.innerText = target + suffix;
        }
      };
      updateCount();
    });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.1, 0.25, 1],
      },
    },
  };

  const imageVariants = {
    hidden: {
      opacity: 0,
      scale: 0.8,
      rotateY: 90,
      filter: "blur(10px)",
    },
    visible: {
      opacity: 1,
      scale: 1,
      rotateY: 0,
      filter: "blur(0px)",
      transition: {
        duration: 1,
        ease: [0.25, 0.1, 0.25, 1],
      },
    },
  };

  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.1, 0.25, 1],
      },
    },
  };

  return (
    <motion.section
      id="about"
      ref={sectionRef}
      className="about-section"
      initial="hidden"
      animate={isVisible ? "visible" : "hidden"}
      variants={sectionVariants}
    >
      <div className="about-particles">
        <Particles
          id="tsparticles-about"
          init={particlesInit}
          options={{
            fullScreen: { enable: false },
            background: { color: "transparent" },
            fpsLimit: 120,
            interactivity: {
              events: {
                onHover: { enable: true, mode: "repulse" },
                onClick: { enable: true, mode: "push" },
              },
              modes: {
                repulse: { distance: 100, duration: 0.4 },
                push: { quantity: 4 },
              },
            },
            particles: {
              color: { value: "#e8b94a" },
              links: {
                color: "#e8b94a",
                distance: 150,
                enable: true,
                opacity: 0.3,
                width: 1,
              },
              move: {
                enable: true,
                speed: 1.5,
                direction: "none",
                outModes: "bounce",
              },
              number: { density: { enable: true, area: 800 }, value: 60 },
              opacity: { value: { min: 0.1, max: 0.3 } },
              shape: { type: "circle" },
              size: { value: { min: 1, max: 3 } },
            },
            detectRetina: true,
          }}
        />
      </div>

      <div className="about-glass-bg"></div>

      <div className="about-container">
        <motion.div
          className="about-header"
          initial="hidden"
          animate={controls}
          variants={containerVariants}
        >
          <motion.h4 className="about-subtitle" variants={itemVariants}>
            Professional Profile
          </motion.h4>
          <motion.h2 className="about-title" variants={itemVariants}>
            <span className="gradient-text">About</span>
          </motion.h2>
        </motion.div>

        <div className="about-grid">
          {/* Intro / Narrative Column */}
          <motion.div
            className="about-intro"
            initial="hidden"
            animate={controls}
            variants={itemVariants}
          >
            <h3 className="about-content-title">
              Software <span className="text-accent">Engineer</span>
            </h3>

            <p className="about-description">
              A disciplined, detail-oriented engineer building scalable web and
              mobile products end to end. I&apos;ve shipped
              <span className="highlight"> 15+ production mobile apps</span> to
              the Play Store (several also on the App Store) and
              <span className="highlight"> 15+ production systems</span> serving
              users
              across healthcare, logistics, education, fintech, and e-commerce.
            </p>
            <p className="about-description">
              My toolkit spans NestJS, Express, FastAPI, Django, Go, and Rust on
              the backend; React, Next.js, and Tailwind on the web; and Flutter
              and React Native on mobile — backed by PostgreSQL, Redis, MongoDB,
              Supabase, and Firebase. I&apos;ve also mastered
              <span className="highlight"> ERPNext</span>, customizing it for
              import/export and manufacturing businesses.
            </p>

            <div className="about-stats-grid">
              {[
                { value: "200K+", label: "App Downloads" },
                { value: "150K+", label: "Users Reached" },
                { value: "15+", label: "Live Systems" },
                { value: "4+", label: "Years Experience" },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  className="about-stat-card"
                  initial="hidden"
                  animate={controls}
                  variants={itemVariants}
                  transition={{ delay: 0.1 }}
                  whileHover={{ y: -2 }}
                >
                  <div className="about-stat-number" data-count={stat.value}>
                    {stat.value}
                  </div>
                  <div className="about-stat-label">{stat.label}</div>
                  <div className="about-stat-bar">
                    <div className="about-stat-progress"></div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Info & Stats Panel (replaces the old profile photo) */}
          <motion.div
            className="about-panel"
            initial="hidden"
            animate={controls}
            variants={itemVariants}
          >
            <div className="about-info-grid">
              {[
                { icon: <FaUser />, title: "Name", value: "Dejen Achenef" },
                {
                  icon: <FaMapMarkerAlt />,
                  title: "Location",
                  value: "Addis Ababa, Ethiopia",
                },
                {
                  icon: <FaEnvelope />,
                  title: "Email",
                  value: "dejenacheneffentedese@gmail.com",
                },
                {
                  icon: <FaPhoneAlt />,
                  title: "Phone",
                  value: "+251965920359",
                },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  className="about-info-card"
                  initial="hidden"
                  animate={controls}
                  variants={itemVariants}
                  transition={{ delay: 0.1 }}
                  whileHover={{ y: -5 }}
                >
                  <div className="about-info-icon">{item.icon}</div>
                  <div>
                    <h4 className="about-info-title">{item.title}</h4>
                    <p className="about-info-value">{item.value}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.button
              onClick={handleDownloadCV}
              className="about-cta"
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5 }}
              whileHover={{
                scale: 1.05,
                boxShadow: "0 10px 25px rgba(232, 185, 74, 0.5)",
              }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="about-cta-icon">
                <FaDownload />
              </span>
              <span className="about-cta-text">Download CV</span>
              <div className="about-cta-hover"></div>
            </motion.button>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default About;
