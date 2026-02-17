"use client";

import { motion } from "framer-motion";

const skills = [
  {
    category: "Frontend",
    items: [
      { name: "HTML5", level: 95, color: "from-orange-500 to-red-500" },
      { name: "CSS3", level: 95, color: "from-blue-500 to-cyan-500" },
      { name: "JavaScript", level: 90, color: "from-yellow-400 to-yellow-600" },
      { name: "React", level: 92, color: "from-cyan-400 to-blue-500" },
      { name: "Next.js", level: 88, color: "from-slate-700 to-slate-900" },
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "Laravel", level: 85, color: "from-red-500 to-orange-600" },
      { name: "PHP", level: 82, color: "from-indigo-500 to-purple-600" },
      { name: "Node.js", level: 80, color: "from-green-500 to-emerald-600" },
    ],
  },
  {
    category: "Mobile",
    items: [
      { name: "Flutter", level: 87, color: "from-blue-400 to-cyan-400" },
      { name: "Dart", level: 85, color: "from-cyan-500 to-blue-500" },
      { name: "React Native", level: 78, color: "from-cyan-400 to-blue-400" },
    ],
  },
  {
    category: "Outils & Autres",
    items: [
      { name: "Git & GitHub", level: 90, color: "from-slate-600 to-slate-800" },
      { name: "Tailwind CSS", level: 93, color: "from-cyan-400 to-blue-500" },
      { name: "TypeScript", level: 85, color: "from-blue-600 to-blue-800" },
      { name: "Docker", level: 75, color: "from-blue-500 to-cyan-500" },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-slate-950" />
      <div className="absolute inset-0 bg-gradient-to-b from-blue-950/10 via-transparent to-purple-950/10" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-4">
            Expertise
          </span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Compétences
            </span>
            <span className="text-white"> Techniques</span>
          </h2>
          <p className="max-w-2xl mx-auto text-slate-400 text-lg">
            Maîtrise approfondie des technologies modernes du développement web et mobile
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skills.map((category, categoryIndex) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
              className="bg-slate-900/50 backdrop-blur-xl rounded-2xl p-8 border border-slate-800 hover:border-slate-700 transition-all"
            >
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <span className="w-2 h-8 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full" />
                {category.category}
              </h3>
              <div className="space-y-5">
                {category.items.map((skill, skillIndex) => (
                  <div key={skill.name}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-slate-300 font-medium">{skill.name}</span>
                      <span className="text-slate-500 text-sm">{skill.level}%</span>
                    </div>
                    <div className="h-3 bg-slate-800 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 + skillIndex * 0.1, ease: "easeOut" }}
                        className={`h-full rounded-full bg-gradient-to-r ${skill.color}`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tech Stack Icons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-20"
        >
          <div className="flex flex-wrap justify-center gap-4">
            {["React", "Next.js", "Laravel", "Flutter", "HTML5", "CSS3", "JavaScript", "TypeScript"].map((tech, index) => (
              <motion.div
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                whileHover={{ scale: 1.1 }}
                className="px-6 py-3 bg-slate-800/50 border border-slate-700 rounded-full text-slate-300 font-medium hover:border-blue-500/50 hover:text-white transition-all cursor-default"
              >
                {tech}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
