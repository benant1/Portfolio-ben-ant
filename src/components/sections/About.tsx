"use client";

import { motion } from "framer-motion";
import { Code2, Smartphone, Globe, Zap, Award, Users } from "lucide-react";

const stats = [
  { icon: Code2, value: "50+", label: "Projets Réalisés" },
  { icon: Users, value: "30+", label: "Clients Satisfaits" },
  { icon: Zap, value: "100%", label: "Passion & Engagement" },
  { icon: Award, value: "2", label: "Certifications" },
];

const services = [
  {
    icon: Globe,
    title: "Développement Web",
    description: "Applications web modernes avec React, Next.js et Laravel. Performance optimale et SEO-friendly.",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Smartphone,
    title: "Applications Mobiles",
    description: "Apps natives et cross-platform avec Flutter. Expérience utilisateur fluide sur iOS et Android.",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Code2,
    title: "Full Stack",
    description: "Solutions complètes frontend + backend. Architecture robuste et scalable pour vos projets.",
    color: "from-green-500 to-emerald-500",
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-slate-950" />
      <div className="absolute inset-0 bg-gradient-to-b from-blue-950/10 via-transparent to-slate-950" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm font-medium mb-4">
            À Propos
          </span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
            <span className="text-white">Qui suis-</span>
            <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              je?
            </span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Description */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-lg text-slate-300 mb-6 leading-relaxed">
              Je suis <span className="text-blue-400 font-semibold">ANITCHEOU BEN</span>, développeur full stack 
              passionné par la création d'applications web et mobiles innovantes. 
              J'ai acquis une solide expertise dans l'écosystème JavaScript/TypeScript et les frameworks modernes.
            </p>
            <p className="text-lg text-slate-300 mb-6 leading-relaxed">
              Ma approche combine créativité technique et rigueur méthodologique. Je m'efforce de créer des 
              solutions élégantes qui répondent parfaitement aux besoins des utilisateurs tout en maintenant 
              les standards les plus élevés de qualité code.
            </p>
            <p className="text-lg text-slate-300 mb-8 leading-relaxed">
              Que ce soit pour un site vitrine, une application complexe ou un projet mobile, 
              je m'engage à livrer des produits performants, sécurisés et évolutifs.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="bg-slate-900/50 border border-slate-800 rounded-xl p-4 text-center hover:border-slate-700 transition-all"
                >
                  <stat.icon className="w-6 h-6 text-blue-400 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-white">{stat.value}</div>
                  <div className="text-sm text-slate-400">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Column - Services */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-bold text-white mb-8">Services Proposés</h3>
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                className="group relative bg-slate-900/50 border border-slate-800 rounded-xl p-6 hover:border-slate-700 transition-all"
              >
                <div className={`absolute inset-0 bg-gradient-to-r ${service.color} opacity-0 group-hover:opacity-5 rounded-xl transition-opacity`} />
                <div className="relative flex items-start gap-4">
                  <div className={`p-3 rounded-lg bg-gradient-to-r ${service.color}`}>
                    <service.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-white mb-2 group-hover:text-blue-400 transition-colors">
                      {service.title}
                    </h4>
                    <p className="text-slate-400 text-sm">
                      {service.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
