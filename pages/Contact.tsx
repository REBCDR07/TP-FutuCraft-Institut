
import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Mail, Phone, MapPin, Send, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Contact: React.FC = () => {
  return (
    <div className="space-y-24 pb-20 relative overflow-hidden">
      {/* Glow Effect */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-6xl aspect-square bg-primary/5 blur-[120px] rounded-full -z-10" />

      {/* Header */}
      <section className="flex flex-col gap-y-6 items-center text-center max-w-4xl mx-auto mt-20 px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-xs font-black uppercase tracking-[0.3em] text-primary bg-primary/10 px-6 py-2 rounded-full border border-primary/20"
        >
          Parlons de votre projet
        </motion.div>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-none">
          Contactez-nous
        </h1>
        <div className="flex items-center gap-3 text-neutral-500 font-bold">
          <Link to="/" className="hover:text-primary transition-colors">Accueil</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-white">Contact</span>
        </div>
      </section>

      {/* Contact Content */}
      <section className="px-6 md:px-10 lg:px-24">
        <div className="grid lg:grid-cols-2 gap-12 max-w-7xl mx-auto">
          {/* Info Card */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white/[0.03] border border-white/5 p-12 rounded-[50px] space-y-12 backdrop-blur-md"
          >
            <div className="space-y-6">
              <div className="w-16 h-16 bg-primary text-dark rounded-2xl flex items-center justify-center shadow-lg shadow-primary/20">
                <Mail className="w-8 h-8" />
              </div>
              <h3 className="text-3xl md:text-4xl font-black text-white leading-tight">
                Besoin d'aide ou de conseils ?
              </h3>
              <p className="text-neutral-400 text-lg leading-relaxed">
                N'hésitez pas à nous contacter pour toute question ou demande de devis personnalisé. Notre équipe d'experts est à votre écoute.
              </p>
            </div>

            <div className="space-y-8">
              <div className="flex items-center gap-6 group">
                <div className="p-4 rounded-2xl bg-white/5 group-hover:bg-primary/20 transition-all">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-[10px] text-neutral-500 uppercase font-black tracking-widest mb-1">Téléphone</p>
                  <a href="tel:+2290166360300" className="text-xl text-white font-bold hover:text-primary transition-colors">+229 01 66 36 03 00</a>
                </div>
              </div>
              <div className="flex items-center gap-6 group">
                <div className="p-4 rounded-2xl bg-white/5 group-hover:bg-primary/20 transition-all">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-[10px] text-neutral-500 uppercase font-black tracking-widest mb-1">Email</p>
                  <a href="mailto:digitalinnovationbj@gmail.com" className="text-xl text-white font-bold hover:text-primary transition-colors">digitalinnovationbj@gmail.com</a>
                </div>
              </div>
              <div className="flex items-center gap-6 group">
                <div className="p-4 rounded-2xl bg-white/5 group-hover:bg-primary/20 transition-all">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-[10px] text-neutral-500 uppercase font-black tracking-widest mb-1">Adresse</p>
                  <p className="text-xl text-white font-bold leading-tight">Immeuble Supermarché Ô Bénin, Godomey.</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form Card */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white p-12 rounded-[50px] text-dark shadow-2xl relative overflow-hidden"
          >
            <div className="relative z-10 space-y-8">
              <h4 className="text-3xl font-black mb-8 leading-tight">Envoyez-nous un message</h4>
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-neutral-400 uppercase tracking-widest ml-1">Nom complet</label>
                    <input type="text" className="w-full px-6 py-4 rounded-2xl border border-neutral-100 bg-neutral-50 focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none font-bold" placeholder="Votre nom" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-neutral-400 uppercase tracking-widest ml-1">Email</label>
                    <input type="email" className="w-full px-6 py-4 rounded-2xl border border-neutral-100 bg-neutral-50 focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none font-bold" placeholder="votre@email.com" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-neutral-400 uppercase tracking-widest ml-1">Sujet du projet</label>
                  <select className="w-full px-6 py-4 rounded-2xl border border-neutral-100 bg-neutral-50 focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none font-bold appearance-none">
                    <option>Site Vitrine</option>
                    <option>E-commerce / Boutique</option>
                    <option>Application Mobile</option>
                    <option>SaaS / Logiciel</option>
                    <option>Marketing & CM</option>
                    <option>Autre</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-neutral-400 uppercase tracking-widest ml-1">Message</label>
                  <textarea rows={4} className="w-full px-6 py-4 rounded-2xl border border-neutral-100 bg-neutral-50 focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none resize-none font-bold" placeholder="Comment pouvons-nous vous aider ?"></textarea>
                </div>
                <button type="submit" className="w-full py-5 rounded-2xl bg-dark text-white font-black hover:bg-primary transition-all flex items-center justify-center gap-3 shadow-xl hover:shadow-primary/20 group">
                  Envoyer le message <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Map */}
      <section className="px-6 md:px-10 lg:px-24 max-w-7xl mx-auto">
        <div className="w-full h-[500px] overflow-hidden rounded-[50px] border border-white/5 relative group">
          <div className="absolute inset-0 bg-primary/10 pointer-events-none group-hover:opacity-0 transition-opacity z-10" />
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3965.0735978109146!2d2.3297041740450233!3d6.384502724764954!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x102357dc7747f489%3A0x647ad63bdbf3f3f0d4!2sDigital%20Innovation!5e0!3m2!1sfr!2sbj!4v1742839513536!5m2!1sfr!2sbj" 
            className="w-full h-full grayscale filter contrast-125"
            loading="lazy" 
            title="Localisation Digital Innovation"
          ></iframe>
        </div>
      </section>
    </div>
  );
};

export default Contact;

