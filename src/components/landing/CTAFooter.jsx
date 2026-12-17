import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Mail, MapPin, Phone, User } from "lucide-react";
import { useLanguage } from "../LanguageContext";
import { SHOW_IMM_2026 } from "@/config/features";

export default function CTAFooter() {
  const { t } = useLanguage();
  return (
    <>
      {/* CTA Section */}
      <section id="contact" className="relative py-32 px-6 bg-[#0a0e27]">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative max-w-4xl mx-auto text-center"
        >
          <div className="p-12 sm:p-16 rounded-3xl border border-white/[0.08] bg-white/[0.03] backdrop-blur-sm">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              {t("Ready to Build Something Amazing?", "Gata să construim ceva extraordinar?")}
            </h2>
            <p className="text-gray-400 text-lg max-w-xl mx-auto mb-8">
              {t(
                "Let's discuss your project. We typically respond within 2 hours during business days.",
                "Hai să discutăm despre proiectul tău. De obicei răspundem în 2 ore în zilele lucrătoare."
              )}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="mailto:contact@getapp.ro"
                className="group px-8 py-4 bg-white hover:bg-gray-100 text-black font-semibold rounded-full transition-all duration-300 hover:shadow-xl hover:shadow-white/10 flex items-center gap-2"
              >
                {t("Get in Touch", "Contactează-ne")}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="tel:+40729030303"
                className="px-8 py-4 border border-white/10 hover:border-white/20 text-gray-300 hover:text-white font-medium rounded-full transition-all duration-300"
              >
                +40 729 03 03 03
              </a>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/[0.06] py-16 px-6 bg-[#0d1230]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            {/* Brand */}
            <div className="md:col-span-2">
              <div className="mb-6">
                <img
                  src="/logo_transparent.png"
                  alt="GetApp Logo"
                  style={{ height: '80px' }}
                />
              </div>
              <p className="text-gray-500 text-sm leading-relaxed max-w-md">
                {t(
                  "Premium custom software development services. We build CRM, ERP, and enterprise solutions that drive growth worldwide.",
                  "Oferim servicii premium de dezvoltare software personalizat. Construim soluții CRM, ERP și enterprise care conduc la creștere la nivel global."
                )}
              </p>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-white font-semibold text-sm mb-4">{t("Contact", "Contact")}</h4>
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-gray-400 text-sm">
                  <User className="w-4 h-4" /> Cazmal Eugeniu
                </div>
                <a href="mailto:contact@getapp.ro" className="flex items-center gap-2 text-gray-400 hover:text-white text-sm transition-colors">
                  <Mail className="w-4 h-4" /> contact@getapp.ro
                </a>
                <a href="tel:+40729030303" className="flex items-center gap-2 text-gray-400 hover:text-white text-sm transition-colors">
                  <Phone className="w-4 h-4" /> +40 729 03 03 03
                </a>
                <div className="flex items-center gap-2 text-gray-400 text-sm">
                  <MapPin className="w-4 h-4" /> {t("Worldwide", "Global")}
                </div>
              </div>
            </div>

            {/* Links */}
            <div>
              <h4 className="text-white font-semibold text-sm mb-4">{t("Links", "Link-uri")}</h4>
              <div className="space-y-3">
                {[
                  { en: "Services", ro: "Servicii" },
                  { en: "Smart Displays", ro: "Smart Displays", href: "/displays/" },
                  { en: "Smart Timesheet", ro: "Smart Pontaj", href: "/smartpontaj" },
                  ...(SHOW_IMM_2026 ? [{ en: "SME Digitalization", ro: "Digitalizare IMM 2026", href: "/DigitalizareIMM" }] : []),
                  { en: "Solutions", ro: "Soluții" },
                  { en: "Process", ro: "Proces" },
                  { en: "Careers", ro: "Cariere" },
                  { en: "Privacy Policy", ro: "Politica de confidențialitate" }
                ].map((l, i) => (
                  <a key={i} href={l.href || "#"} className="block text-gray-400 hover:text-white text-sm transition-colors">
                    {t(l.en, l.ro)}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* SEO Text Block */}
          <div className="mt-12 mb-8 pt-8 border-t border-white/[0.06]">
            <h3 className="text-gray-400 font-semibold text-sm mb-2">
              {t("GetApp - Custom Software Development & IT Services Romania", "GetApp - Dezvoltare Software & Servicii IT București, România")}
            </h3>
            <p className="text-gray-500 text-xs leading-relaxed text-justify">
              {t(
                SHOW_IMM_2026
                  ? "GetApp offers custom software development and IT services in Romania, specializing in custom software solutions, enterprise CRM systems, ERP platforms, web applications, and mobile app development. We help businesses automate workflows, scale operations, and access EU non-reimbursable funds (SME Digitalization 2026). Our IT services cover the entire lifecycle from UI/UX design to robust backend architecture and cloud deployment. Whether you need custom software development in Bucharest or a reliable technology partner, GetApp delivers high-performance digital products tailored to your specific industry needs."
                  : "GetApp offers custom software development and IT services in Romania, specializing in custom software solutions, enterprise CRM systems, ERP platforms, web applications, and mobile app development. We help businesses automate workflows and scale operations. Our IT services cover the entire lifecycle from UI/UX design to robust backend architecture and cloud deployment. Whether you need custom software development in Bucharest or a reliable technology partner, GetApp delivers high-performance digital products tailored to your specific industry needs.",
                SHOW_IMM_2026
                  ? "GetApp oferă servicii de dezvoltare software și servicii IT din România (București / Global): soluții software la comandă, sisteme CRM enterprise, platforme ERP, creare aplicații web și dezvoltare aplicații mobile (iOS & Android). Ajutăm afacerile să-și automatizeze fluxurile de lucru, să-și scaleze operațiunile și să acceseze fonduri europene nerambursabile (Digitalizare IMM 2026). Oferim servicii IT complete, de la design UI/UX, arhitectură backend, până la implementare cloud și mentenanță. Indiferent dacă ai nevoie de servicii de dezvoltare software în București sau de un partener tehnologic de încredere la nivel național, GetApp livrează produse digitale performante, sigure și adaptate cerințelor tale specifice de business."
                  : "GetApp oferă servicii de dezvoltare software și servicii IT din România (București / Global): soluții software la comandă, sisteme CRM enterprise, platforme ERP, creare aplicații web și dezvoltare aplicații mobile (iOS & Android). Ajutăm afacerile să-și automatizeze fluxurile de lucru și să-și scaleze operațiunile. Oferim servicii IT complete, de la design UI/UX, arhitectură backend, până la implementare cloud și mentenanță. Indiferent dacă ai nevoie de servicii de dezvoltare software în București sau de un partener tehnologic de încredere la nivel național, GetApp livrează produse digitale performante, sigure și adaptate cerințelor tale specifice de business."
              )}
            </p>
          </div>

          <div className="border-t border-white/[0.06] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-gray-600 text-xs">
              {t("© 2026 GetApp. All rights reserved.", "© 2026 GetApp. Toate drepturile rezervate.")}
            </p>
            <p className="text-gray-700 text-xs">
              {t("Crafted with precision", "Creat cu precizie")}
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}