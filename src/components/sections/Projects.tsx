"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github, Sparkles } from "lucide-react";

const projects = [
  {
    title: "E-Commerce Platform",
    description: "Plateforme e-commerce complète avec Laravel, React et paiement intégré. Gestion des stocks, panier d'achat et tableau de bord admin.",
    image: "🛒",
    tags: ["Laravel", "React", "MySQL", "Stripe"],
    color: "from-orange-500 to-red-500",
    github: "#",
    demo: "#",
  },
  {
    title: "Mobile Banking App",
    description: "Application bancaire mobile sécurisée avec Flutter. Transferts d'argent, historique des transactions et authentification biométrique.",
    image: "💰",
    tags: ["Flutter", "Dart", "Firebase", "REST API"],
    color: "from-blue-500 to-cyan-500",
    github: "#",
    demo: "#",
  },
  {
    title: "SaaS Dashboard",
    description: "Tableau de bord analytics en temps réel avec Next.js. Visualisation de données, rapports automatisés et intégrations multiples.",
    image: "📊",
    tags: ["Next.js", "TypeScript", "Tailwind", "Prisma"],
    color: "from-purple-500 to-pink-500",
    github: "#",
    demo: "#",
  },
  {
    title: "Social Network",
    description: "Réseau social avec messagerie instantanée, notifications en temps réel et système de likes/comments. Architecture microservices.",
    image: "💬",
    tags: ["React", "Node.js", "Socket.io", "MongoDB"],
    color: "from-green-500 to-emerald-500",
    github: "#",
    demo: "#",
  },
  {
    title: "AI Content Generator",
    description: "Générateur de contenu alimenté par IA avec React et API OpenAI. Génération de textes, images et suggestions SEO.",
    image: "🤖",
    tags: ["React", "OpenAI", "Node.js", "Redis"],
    color: "from-violet-500 to-purple-500",
    github: "#",
    demo: "#",
  },
  {
    title: "Healthcare App",
    description: "Application de santé pour la gestion des rendez-vous médicaux et dossiers patients. Conforme aux normes HIPAA.",
    image: "🏥",
    tags: ["Flutter", "Laravel", "PostgreSQL", "AWS"],
    color: "from-cyan-500 to-blue-500",
    github: "#",
    demo: "#",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-slate-950" />
      <div className="absolute inset-0 bg-gradient-to-b from-purple-950/10 via-transparent to-blue-950/10" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-sm font-medium mb-4">
            <Sparkles className="w-4 h-4" />
            Portfolio
          </span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
            <span className="text-white">Mes </span>
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Projets
            </span>
          </h2>
          <p className="max-w-2xl mx-auto text-slate-400 text-lg">
            Découvrez une sélection de mes réalisations les plus récentes et impactantes
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative bg-slate-900/50 backdrop-blur-xl rounded-2xl overflow-hidden border border-slate-800 hover:border-slate-600 transition-all duration-300"
            >
              {/* Gradient Overlay */}
              <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />

              {/* Content */}
              <div className="relative p-6">
                {/* Icon */}
                <div className="w-16 h-16 rounded-xl bg-slate-800 flex items-center justify-center text-4xl mb-4 group-hover:scale-110 transition-transform">
                  {project.image}
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-slate-400 text-sm mb-4 line-clamp-3">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs font-medium bg-slate-800 text-slate-300 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-4">
                  <a
                    href={project.github}
                    className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
                  >
                    <Github className="w-5 h-5" />
                    <span className="text-sm">Code</span>
                  </a>
                  <a
                    href={project.demo}
                    className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
                  >
                    <ExternalLink className="w-5 h-5" />
                    <span className="text-sm">Demo</span>
                  </a>
                </div>
              </div>

              {/* Glow Effect */}
              <div className={`absolute -inset-px bg-gradient-to-r ${project.color} rounded-2xl opacity-0 group-hover:opacity-20 blur-xl transition-opacity -z-10`} />
            </motion.div>
          ))}
        </div>

        {/* View More Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-16"
        >
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 bg-slate-800/50 border border-slate-700 rounded-full font-semibold text-white hover:border-blue-500/50 hover:bg-blue-500/10 transition-all hover:scale-105"
          >
            <Github className="w-5 h-5" />
            Voir plus sur GitHub
          </a>
        </motion.div>
      </div>
    </section>
  );
}
