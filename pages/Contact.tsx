
import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Mail, Phone, MapPin, Send } from 'lucide-react';
import { Link } from 'react-router-dom';

const Contact: React.FC = () => {
  return (
    <div className="space-y-24 pb-20">
      {/* Header */}
      <section className="flex flex-col gap-y-4 items-center text-center md:w-2/3 md:mx-auto mt-20 px-4">
        <h1 className="text-4xl font-bold md:text-5xl lg:text-7xl text-primary">Contactez-nous</h1>
        <div className="flex items-center gap-2 text-neutral-500">
          <Link to="/" className="hover:text-primary transition-colors">Accueil</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-neutral-300">Contact</span>
        </div>
      </section>

      {/* Contact Content */}
      <section className="px-4 md:px-10 lg:px-24">
        <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Info Card */}
          <div className="bg-white/5 border border-white/5 p-10 rounded-[40px] space-y-10">
            <div className="space-y-4">
              <div className="w-14 h-14 bg-primary text-dark rounded-2xl flex items-center justify-center">
                <Mail className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold">Besoin d'aide ou de conseils ?</h3>
              <p className="text-neutral-400">N'hésitez pas à nous contacter pour toute question ou demande de devis personnalisé.</p>
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-4 group">
                <div className="p-3 rounded-full bg-white/5 group-hover:bg-primary/20 transition-colors">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-neutral-500 uppercase font-bold">Téléphone</p>
                  <a href="tel:+2290166360300" className="text-white hover:text-primary">+229 01 66 36 03 00</a>
                </div>
              </div>
              <div className="flex items-center gap-4 group">
                <div className="p-3 rounded-full bg-white/5 group-hover:bg-primary/20 transition-colors">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-neutral-500 uppercase font-bold">Email</p>
                  <a href="mailto:contact@digitalinnovation.bj" className="text-white hover:text-primary">contact@digitalinnovation.bj</a>
                </div>
              </div>
              <div className="flex items-center gap-4 group">
                <div className="p-3 rounded-full bg-white/5 group-hover:bg-primary/20 transition-colors">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-neutral-500 uppercase font-bold">Adresse</p>
                  <p className="text-white">Immeuble Supermarché Ô Bénin, Godomey.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Card */}
          <div className="bg-white p-10 rounded-[40px] text-dark shadow-2xl">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-neutral-400 uppercase">Nom</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none" placeholder="Votre nom" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-neutral-400 uppercase">Email</label>
                  <input type="email" className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none" placeholder="votre@email.com" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-neutral-400 uppercase">Sujet</label>
                <select className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none bg-white">
                  <option>Site Vitrine</option>
                  <option>E-commerce</option>
                  <option>App Mobile</option>
                  <option>Autre</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-neutral-400 uppercase">Message</label>
                <textarea rows={4} className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none resize-none" placeholder="Comment pouvons-nous vous aider ?"></textarea>
              </div>
              <button type="submit" className="w-full py-4 rounded-xl bg-secondary text-white font-bold hover:bg-primary hover:text-dark transition-all flex items-center justify-center gap-3">
                Envoyer le message <Send className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="w-full h-[400px] overflow-hidden rounded-3xl px-4 lg:px-24">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3965.0735978109146!2d2.3297041740450233!3d6.384502724764954!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x102357dc7747f489%3A0x647ad63bdbf3f3f0d4!2sDigital%20Innovation!5e0!3m2!1sfr!2sbj!4v1742839513536!5m2!1sfr!2sbj" 
          className="w-full h-full grayscale border-none"
          loading="lazy" 
          title="Google Map"
        ></iframe>
      </section>
    </div>
  );
};

export default Contact;
