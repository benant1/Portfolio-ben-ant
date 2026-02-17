"use client";

import { motion } from "framer-motion";
import { Heart, ArrowUp } from "lucide-react";
import Image from "next/image";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentYear = new Date().getFullYear();

  const footerLinks = [
    {
      title: "Navigation",
      links: [
        { name: "Accueil", href: "#hero" },
        { name: "À Propos", href: "#about" },
        { name: "Compétences", href: "#skills" },
        { name: "Projets", href: "#projects" },
        { name: "Contact", href: "#contact" },
      ],
    },
    {
      title: "Technologies",
      links: [
        { name: "React", href: "#" },
        { name: "Next.js", href: "#" },
        { name: "Laravel", href: "#" },
        { name: "Flutter", href: "#" },
      ],
    },
    {
      title: "Contact",
      links: [
        { name: "anitcheou.ben@gmail.com", href: "mailto:anitcheou.ben@gmail.com" },
        { name: "+228 97 98 25 64 (Togo)", href: "tel:+22897982564" },
        { name: "+229 01 42 07 76 78 (Bénin)", href: "tel:+2290142077678" },
        { name: "TOGO / Aného", href: "#" },
      ],
    },
  ];

  return (
    <footer className="relative bg-slate-950 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-white p-1">
                <Image
                  src="/Gemini_Generated_Image_ue2y2yue2y2yue2y-removebg-preview.png"
                  alt="BCN Logo"
                  fill
                  sizes="48px"
                  className="object-contain"
                />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                ANITCHEOU BEN
              </span>
            </div>
            <p className="text-slate-400 text-sm mb-6">
              Développeur Full Stack & Mobile passionné par la création d'applications web et mobiles innovantes.
            </p>
          </motion.div>

          {/* Links */}
          {footerLinks.map((section, index) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: (index + 1) * 0.1 }}
            >
              <h4 className="text-white font-semibold mb-4">{section.title}</h4>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-slate-400 hover:text-blue-400 transition-colors text-sm"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4"
        >
          <p className="text-slate-400 text-sm flex items-center gap-1">
            © {currentYear} ANITCHEOU BEN. Fait avec
            <Heart className="w-4 h-4 text-red-500 fill-red-500" />
            en React & Next.js
          </p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-full text-slate-400 hover:text-white hover:border-blue-500/50 hover:bg-blue-500/10 transition-all"
          >
            <ArrowUp className="w-4 h-4" />
            <span className="text-sm">Retour en haut</span>
          </button>
        </motion.div>
      </div>
    </footer>
  );
}
