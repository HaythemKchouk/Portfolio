import React from "react";
import { motion } from "framer-motion";

// Navbar
function Navbar() {
  const links = [
    { name: "Accueil", id: "home" },
    { name: "À propos", id: "about" },
    { name: "Expériences", id: "experience" },
    { name: "Projets", id: "projects" },
    { name: "Compétences", id: "skills" },
    { name: "Contact", id: "contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow-md p-4 flex justify-between items-center z-50">
      <h1 className="text-2xl font-bold text-blue-600">Mohamed Haythem Kchouk</h1>
      <div className="space-x-6">
        {links.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            className="text-gray-700 hover:text-blue-600 font-medium transition"
          >
            {link.name}
          </a>
        ))}
      </div>
    </nav>
  );
}


// Hero
function Hero() {
  return (
    <section id="home" className="h-screen flex flex-col justify-center items-center text-center bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 text-white">
      <motion.h1 
        initial={{ opacity: 0, y: -20 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ duration: 1 }}
        className="text-5xl md:text-6xl font-extrabold drop-shadow-lg">
        Mohamed Haythem Kchouk 👋
      </motion.h1>
      <p className="mt-4 text-xl md:text-2xl drop-shadow-sm">
        Full Stack Developer | DevOps | Data
      </p>
      <a href="/cv.pdf" target="_blank" className="mt-6 px-6 py-3 bg-white text-blue-600 font-semibold rounded-xl shadow-lg hover:bg-blue-600 hover:text-white transition">
        Télécharger CV
      </a>
    </section>
  );
}

// Wrapper pour sections
function SectionWrapper({ id, title, children, bg="bg-white" }) {
  return (
    <section id={id} className={`${bg} p-10 min-h-[50vh] text-center`}>
      <h2 className="text-3xl font-bold mb-6 text-blue-700">{title}</h2>
      {children}
    </section>
  );
}

// About
function About() {
  return (
    <SectionWrapper id="about" title="À propos" bg="bg-gray-50">
      <p className="text-lg max-w-2xl mx-auto">
        Ingénieur en informatique passionné par le développement full stack, DevOps et le cloud. Basé à Tunis 🇹🇳.
      </p>
      <p className="mt-4">📍 L’Aouina, Tunis, Tunisie</p>
      <p className="mt-2">📧 haythem.kchouk@gmail.com | m.kchouk19080@pi.tn</p>
      <p className="mt-2">📱 (+216) 90005149</p>
    </SectionWrapper>
  );
}

// Experience
function Experience() {
  const exp = [
    { titre: "Stagiaire - Fondative", date: "Fév 2025 - Juin 2025", desc: "Plateforme GitOps pour Kubernetes (React, Node.js, PostgreSQL, GitLab CI/CD, Docker, Kubernetes)." },
    { titre: "Stagiaire - Opalia Recordati", date: "Juin 2024 - Août 2024", desc: "Croisement de données & projet DevOps (Spring, Jenkins, Docker, SonarQube, Grafana)." },
    { titre: "Stagiaire - Thales Research Technology", date: "Juin 2024 - Août 2024", desc: "IA prédictive sur GitHub Actions pour analyser commits." },
    { titre: "Stagiaire - Everclick", date: "Juil 2023 - Août 2023", desc: "Plateforme de recrutement (Spring Boot, Angular, PostgreSQL)." },
  ];
  return (
    <SectionWrapper id="experience" title="Expériences" bg="bg-white">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {exp.map((e, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.2 }}
            className="bg-gray-50 p-6 rounded-2xl shadow hover:shadow-xl transition">
            <h3 className="text-xl font-bold text-blue-600">{e.titre}</h3>
            <p className="text-sm text-gray-500">{e.date}</p>
            <p className="mt-2">{e.desc}</p>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}

// Projects
function Projects() {
  const projets = [
    { titre: "Pipeline CI/CD Jenkins", desc: "Automatisation CI/CD avec Jenkins, Maven, SonarQube." },
    { titre: "Poker Planning", desc: "Application Agile avec Spring Boot et Angular." },
    { titre: "Comparateur de prix", desc: "Scraping & comparaison avec Python et Flask." },
    { titre: "Recettes de cuisine", desc: "Site MERN interactif pour partager des recettes." },
  ];
  return (
    <SectionWrapper id="projects" title="Projets Académiques" bg="bg-gray-50">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projets.map((p, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.2 }}
            className="bg-gradient-to-r from-blue-100 to-purple-100 p-6 rounded-2xl shadow hover:scale-105 transition transform">
            <h3 className="text-xl font-bold text-purple-700">{p.titre}</h3>
            <p className="mt-2 text-gray-700">{p.desc}</p>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}

// Skills
function Skills() {
  const skills = ["Java", "Spring Boot", "React", "Angular", "Python", "Docker", "Kubernetes", "GitLab CI/CD", "Jenkins", "SQL", "GraphQL"];
  return (
    <SectionWrapper id="skills" title="Compétences" bg="bg-white">
      <div className="flex flex-wrap justify-center gap-3">
        {skills.map((s, i) => (
          <span key={i} className="px-4 py-2 bg-gradient-to-r from-blue-400 to-purple-400 text-white rounded-full font-semibold shadow">{s}</span>
        ))}
      </div>
    </SectionWrapper>
  );
}

// Contact
function Contact() {
  return (
    <SectionWrapper id="contact" title="Contact" bg="bg-gray-50">
      <p className="mb-2">📩 haythem.kchouk@gmail.com | m.kchouk19080@pi.tn</p>
      <p className="mb-2">📱 (+216) 90005149</p>
      <p className="mb-2">
        🔗 <a href="https://linkedin.com/in/mohamed-haythem-kchouk-249ab6151/" className="text-blue-600 hover:text-blue-800 transition">LinkedIn</a> | <a href="https://github.com/HaythemKchouk" className="text-blue-600 hover:text-blue-800 transition">GitHub</a>
      </p>
    </SectionWrapper>
  );
}

// App
export default function App() {
  return (
    <div className="scroll-smooth">
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Contact />
    </div>
  );
}
