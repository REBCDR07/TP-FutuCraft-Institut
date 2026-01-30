
import React from 'react';
import { motion } from 'framer-motion';
import { 
  ChevronRight, 
  Target, 
  ShieldCheck, 
  Zap, 
  Layout, 
  Compass, 
  Code, 
  Layers,
  Sparkles,
  Users,
  Award
} from 'lucide-react';
import { Link } from 'react-router-dom';
import TestimonialCarousel from '../components/TestimonialCarousel';

const SectionTitle: React.FC<{ title: string; subtitle?: string; centered?: boolean }> = ({ title, subtitle, centered }) => (
  <div className={`mb-16 space-y-4 ${centered ? 'text-center' : ''}`}>
    {subtitle && (
      <motion.span 
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-primary-light font-bold text-xs uppercase tracking-widest bg-primary/10 px-4 py-2 rounded-full inline-block"
      >
        {subtitle}
      </motion.span>
    )}
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight"
    >
      {title}
    </motion.h2>
  </div>
);

const About: React.FC = () => {
  return (
    <div className="relative">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-[1000px] overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[10%] w-[500px] h-[500px] bg-primary/10 blur-[120px] rounded-full" />
        <div className="absolute top-[20%] right-[-5%] w-[400px] h-[400px] bg-emerald-500/10 blur-[100px] rounded-full" />
      </div>

      {/* Hero Header */}
      <header className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-6"
          >
            <span className="text-sm font-medium text-neutral-400 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full">
              Digital Innovation Agency
            </span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl lg:text-8xl font-black text-white mb-8 tracking-tighter"
          >
            À propos de <span className="text-gradient">Digital Innovation</span>
          </motion.h1>
          
          <nav className="flex items-center gap-3 text-neutral-500 font-medium">
            <Link to="/" className="hover:text-primary transition-colors">Accueil</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-white">À propos</span>
          </nav>
        </div>
      </header>

      {/* Intro Section */}
      <section className="py-24 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
                Derrière l'innovation, une équipe <span className="italic font-light">passionnée</span>.
              </h2>
              <p className="text-xl text-neutral-400 leading-relaxed max-w-xl">
                Digital Innovation, c'est une équipe jeune, dynamique et engagée, prête à transformer vos ambitions en réalité. Nous accompagnons les entrepreneurs, PME et startups SaaS avec des stratégies digitales innovantes et des solutions sur mesure.
              </p>
              <div className="pt-4">
                <button className="bg-primary hover:bg-primary-dark text-white font-bold py-4 px-8 rounded-2xl transition-all shadow-lg shadow-primary/20 flex items-center gap-2 group">
                  Démarrer un projet
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute inset-0 bg-primary/20 blur-[80px] rounded-full -z-10 animate-pulse" />
              <div className="relative rounded-[40px] overflow-hidden border border-white/10 glass-card p-2 shadow-2xl">
                <img 
                  src="https://picsum.photos/1200/900?random=10" 
                  alt="Equipe Digital Innovation" 
                  className="rounded-[32px] w-full aspect-[4/3] object-cover hover:scale-105 transition-transform duration-700" 
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Who We Are Grid */}
      <section className="py-24 px-6 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto">
          <SectionTitle title="Qui sommes-nous ?" subtitle="Notre Identité" centered />
          
          <div className="grid md:grid-cols-2 gap-12 mb-24">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-card p-10 rounded-[32px] space-y-6 flex flex-col justify-center border-l-4 border-l-primary"
            >
              <Users className="w-12 h-12 text-primary" />
              <h3 className="text-3xl font-bold text-white">Une équipe jeune et dynamique</h3>
              <p className="text-lg text-neutral-400 leading-relaxed">
                Digital Innovation, c'est une équipe passionnée qui fusionne créativité et technologie pour développer des solutions digitales innovantes adaptées aux entreprises modernes.
              </p>
            </motion.div>
            <div className="rounded-[32px] overflow-hidden shadow-2xl border border-white/10">
              <img src="https://picsum.photos/800/600?random=11" alt="Notre équipe" className="w-full h-full object-cover" />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="rounded-[32px] overflow-hidden shadow-2xl border border-white/10 order-2 md:order-1">
              <img src="https://picsum.photos/800/600?random=12" alt="Notre approche" className="w-full h-full object-cover" />
            </div>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-card p-10 rounded-[32px] space-y-6 flex flex-col justify-center border-r-4 border-r-primary text-right items-end order-1 md:order-2"
            >
              <Compass className="w-12 h-12 text-primary" />
              <h3 className="text-3xl font-bold text-white">Notre approche</h3>
              <p className="text-lg text-neutral-400 leading-relaxed">
                De la stratégie à l'exécution, nous accompagnons nos clients avec une méthodologie structurée qui allie innovation, analyse et optimisation continue.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <SectionTitle title="Notre processus de travail" subtitle="Méthodologie" centered />
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { step: "Planning", desc: "Analyse et définition précise de vos besoins.", icon: <Layout className="w-8 h-8" /> },
              { step: "Conception", desc: "Création de l'architecture logicielle et wireframes.", icon: <Layers className="w-8 h-8" /> },
              { step: "Design", desc: "Définition de l'identité visuelle et UX stratégique.", icon: <Sparkles className="w-8 h-8" /> },
              { step: "Développement", desc: "Implémentation robuste et tests rigoureux.", icon: <Code className="w-8 h-8" /> }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="group relative glass-card p-8 rounded-[32px] hover:bg-white/5 transition-all duration-500 border-b-2 border-b-transparent hover:border-b-primary"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-8 group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <div className="absolute top-8 right-8 text-4xl font-black text-white/5 group-hover:text-primary/10 transition-colors">
                  0{i + 1}
                </div>
                <h4 className="text-2xl font-bold text-white mb-4">{item.step}</h4>
                <p className="text-neutral-500 group-hover:text-neutral-400 transition-colors leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-24 px-6 relative">
        <div className="max-w-7xl mx-auto space-y-32">
          {/* Vision */}
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8 order-2 lg:order-1">
              <span className="text-primary-light font-bold text-xs uppercase tracking-widest">Notre Vision</span>
              <h3 className="text-5xl font-black text-white leading-none">Innovation,<br />Numérique.</h3>
              <p className="text-xl text-neutral-400 leading-relaxed italic">
                "Nous aspirons à créer un monde où l'innovation digitale permet aux entreprises et aux individus d'atteindre leur plein potentiel."
              </p>
            </div>
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="rounded-[40px] overflow-hidden border border-white/10 shadow-2xl order-1 lg:order-2"
            >
              <img src="https://picsum.photos/1000/700?random=15" alt="Vision" className="w-full aspect-[4/3] object-cover" />
            </motion.div>
          </div>

          {/* Mission */}
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="rounded-[40px] overflow-hidden border border-white/10 shadow-2xl"
            >
              <img src="https://picsum.photos/1000/700?random=16" alt="Mission" className="w-full aspect-[4/3] object-cover" />
            </motion.div>
            <div className="space-y-8">
              <span className="text-primary-light font-bold text-xs uppercase tracking-widest">Notre Mission</span>
              <h3 className="text-5xl font-black text-white leading-none">Croissance<br />Digitale.</h3>
              <p className="text-xl text-neutral-400 leading-relaxed">
                Fournir des solutions numériques stratégiques et performantes qui boostent la croissance et transforment les défis en opportunités concrètes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section className="py-24 px-6 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto">
          <SectionTitle title="Pourquoi nous choisir ?" subtitle="Nos Forces" centered />
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Solutions sur mesure",
                desc: "Nous concevons des solutions digitales adaptées à vos besoins pour maximiser votre impact en ligne et optimiser votre croissance.",
                icon: <Target className="w-8 h-8" />
              },
              {
                title: "Design & Performance",
                desc: "Nos designs allient esthétique et efficacité pour une expérience utilisateur fluide et engageante, quel que soit l'appareil utilisé.",
                icon: <Zap className="w-8 h-8" />
              },
              {
                title: "Accompagnement",
                desc: "Nous vous accompagnons à chaque étape avec un support réactif et une expertise pour assurer la réussite de vos projets digitaux.",
                icon: <ShieldCheck className="w-8 h-8" />
              }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-10 rounded-[40px] hover:border-primary/40 transition-all group"
              >
                <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center text-primary mb-8">
                  {item.icon}
                </div>
                <h4 className="text-2xl font-bold text-white mb-4 group-hover:text-primary transition-colors">{item.title}</h4>
                <p className="text-neutral-400 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Clients Section */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <SectionTitle title="Des clients satisfaits" subtitle="Confiance" centered />
          <p className="text-xl text-neutral-400 mb-16 max-w-2xl mx-auto">
            Des entreprises et entrepreneurs visionnaires nous font confiance pour élever leurs standards numériques.
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {["E-Commerce Hub", "SaaS Flow", "Fintech Pro", "HealthTech", "InnoStore", "MediaWave"].map((client, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05, y: -5 }}
                className="aspect-video glass-card rounded-2xl flex items-center justify-center grayscale hover:grayscale-0 transition-all border border-white/5"
              >
                <div className="flex items-center gap-2 opacity-60">
                  <Award className="w-5 h-5 text-primary" />
                  <span className="font-bold text-xs uppercase tracking-tighter text-white">{client}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6 bg-gradient-to-b from-dark to-black">
        <div className="max-w-7xl mx-auto">
          <SectionTitle title="Avis de nos clients" subtitle="Témoignages" centered />
          <TestimonialCarousel />
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 px-6">
        <div className="max-w-5xl mx-auto glass-card rounded-[60px] p-16 text-center relative overflow-hidden group">
          <div className="absolute inset-0 bg-primary/5 group-hover:bg-primary/10 transition-colors -z-10" />
          <div className="space-y-8 relative z-10">
            <h2 className="text-5xl md:text-7xl font-black text-white leading-tight">
              Elevons les normes du numérique.
            </h2>
            <p className="text-2xl text-primary-light font-medium">
              Let's raise digital standards together.
            </p>
            <div className="pt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-dark font-bold py-5 px-10 rounded-2xl hover:bg-primary hover:text-white transition-all transform hover:-translate-y-1">
                Parlons de votre projet
              </button>
              <button className="bg-transparent border border-white/20 text-white font-bold py-5 px-10 rounded-2xl hover:bg-white/10 transition-all">
                Voir nos réalisations
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
