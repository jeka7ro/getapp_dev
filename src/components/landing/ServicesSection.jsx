import React from "react";
import { motion } from "framer-motion";
import {
  Monitor,
  Database,
  Shield,
  Zap,
  Globe,
  Smartphone,
} from "lucide-react";
import { useLanguage } from "../LanguageContext";

const services = [
  {
    key: "crm",
    icon: Monitor,
    titleEn: "CRM Development",
    titleRo: "Dezvoltare CRM",
    descEn: "Custom customer relationship management platforms that streamline your sales pipeline and client interactions.",
    descRo: "Platforme personalizate de management al relațiilor cu clienții care optimizează procesul de vânzări și interacțiunile cu clienții.",
  },
  {
    key: "erp",
    icon: Database,
    titleEn: "ERP Systems",
    titleRo: "Sisteme ERP",
    descEn: "End-to-end enterprise resource planning solutions integrating finance, HR, inventory, and operations.",
    descRo: "Soluții complete de planificare a resurselor care integrează zona financiară, HR, stocuri și operațiuni.",
  },
  {
    key: "cybersecurity",
    icon: Shield,
    titleEn: "Cybersecurity",
    titleRo: "Securitate cibernetică",
    descEn: "Enterprise-grade security audits, penetration testing, and compliance-ready architectures.",
    descRo: "Audituri de securitate avansate, teste de penetrare și arhitecturi pregătite pentru conformitate.",
  },
  {
    key: "automation",
    icon: Zap,
    titleEn: "Process Automation",
    titleRo: "Automatizarea proceselor",
    descEn: "Intelligent workflow automation that eliminates repetitive tasks and boosts productivity by 10x.",
    descRo: "Automatizare inteligentă a fluxurilor de lucru care elimină sarcinile repetitive și crește productivitatea de 10x.",
  },
  {
    key: "web",
    icon: Globe,
    titleEn: "Web Applications",
    titleRo: "Aplicații web",
    descEn: "High-performance web platforms built with modern frameworks and scalable cloud infrastructure.",
    descRo: "Platforme web performante construite cu tehnologii moderne și infrastructură cloud scalabilă.",
  },
  {
    key: "mobile",
    icon: Smartphone,
    titleEn: "Mobile Apps",
    titleRo: "Aplicații mobile",
    descEn: "Native and cross-platform mobile applications with stunning UX and seamless backend integration.",
    descRo: "Aplicații mobile native și cross-platform cu design UX modern și integrare impecabilă cu backend-ul.",
  },
];

export default function ServicesSection() {
  const { t } = useLanguage();

  return (
    <section id="services" className="relative py-32 px-6 bg-[#0d1230]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-gray-400 text-sm font-semibold tracking-widest uppercase">
            {t("What We Do", "Ce facem")}
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mt-3">
            {t("Our Services", "Serviciile noastre")}
          </h2>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto text-lg">
            {t(
              "Full-spectrum software development tailored for growth-oriented businesses",
              "Servicii complete de dezvoltare software adaptate afacerilor orientate spre creștere"
            )}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s, i) => (
            <motion.div
              key={s.key}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ delay: i * 0.08, duration: 0.6 }}
              className="group relative p-8 rounded-2xl border border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/10 transition-all duration-500"
            >
              <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-5 group-hover:bg-white/10 transition-colors duration-500">
                <s.icon className="w-6 h-6 text-gray-300" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">{t(s.titleEn, s.titleRo)}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{t(s.descEn, s.descRo)}</p>
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}