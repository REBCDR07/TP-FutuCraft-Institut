
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  CornerRightDown, 
  MessageCircle, 
  ArrowRight, 
  TrendingUp, 
  Figma, 
  PenTool, 
  Code, 
  Users, 
  PieChart, 
  PencilRuler, 
  Code2, 
  Smartphone, 
  Rocket, 
  Plus,
  BookOpen,
  Calendar
} from 'lucide-react';
import { Link } from 'react-router-dom';
import FlipWords from '../components/FlipWords';
import IconCloud from '../components/IconCloud';

const Home: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    { q: "Quels types de projets Digital Innovation prend en charge ?", a: "Nous prenons en charge les sites vitrines, e-commerce, applications mobiles, SaaS et chartes graphiques." },
    { q: "Combien de temps faut-il pour terminer un projet ?", a: "Tout dépend de la complexité, mais comptez entre 2 semaines et 3 mois." },
    { q: "Est-ce que Digital Innovation travaille avec des entreprises à l’étranger ?", a: "Oui, nous travaillons avec des clients partout dans le monde via le digital." },
    { q: "Proposez-vous des services personnalisés ?", a: "Absolument, chaque projet est unique et adapté à vos besoins spécifiques." },
    { q: "Quels sont les coûts pour vos services ?", a: "Nos tarifs sont compétitifs et démarrent à 200 000 FCFA pour un site vitrine." }
  ];

  const serviceCards = [
    { title: "Community & Social Media Manager", desc: "Nous transformons vos réseaux sociaux en puissants leviers de croissance.", icon: <TrendingUp className="w-6 h-6" /> },
    { title: "Designer graphique & UI/UX", desc: "Nos designers créent des designs qui captivent et des interfaces qui marquent.", icon: <Figma className="w-6 h-6" /> },
    { title: "Copywriter & Ghostwriter", desc: "Nous donnons vie à vos idées avec des mots qui inspirent et convainquent.", icon: <PenTool className="w-6 h-6" /> },
    { title: "Développeurs web & mobile", desc: "Nos développeurs conçoivent des sites et applications solides et performants.", icon: <Code className="w-6 h-6" /> }
  ];

  const articles = [
    {
      title: "Introduction à React",
      category: "Développement",
      desc: "Les bases de React pour construire des interfaces modernes et performantes.",
      date: "12 Mai 2025"
    },
    {
      title: "Optimisation pour les moteurs de recherche",
      category: "SEO",
      desc: "L'importance du SEO et comment dominer les résultats de recherche.",
      date: "08 Mai 2025"
    },
    {
      title: "Pourquoi migrer vers le cloud en 2025 ?",
      category: "Cloud",
      desc: "Les tendances du cloud computing et les avantages pour votre infrastructure.",
      date: "05 Mai 2025"
    },
    {
      title: "Protégez vos données en ligne",
      category: "Sécurité",
      desc: "La cybersécurité en entreprise : les meilleures pratiques pour 2025.",
      date: "01 Mai 2025"
    }
  ];

  return (
    <div className="space-y-20">
      {/* Hero */}
      <section className="flex flex-col md:flex-row h-fit lg:min-h-[80vh] w-full px-4 md:px-10 lg:px-24 overflow-hidden antialiased items-center justify-center py-20">
        <div className="w-full md:w-3/5 lg:w-8/12 p-4 z-10">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-white text-4xl font-bold lg:text-7xl leading-tight"
          >
            Agence <FlipWords words={['web', 'de com', 'digitale']} /> <br/>
            <span className="text-primary">Digital Innovation.</span>
          </motion.h1>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-6 max-w-lg text-base lg:text-xl font-normal text-neutral-400 leading-relaxed"
          >
            Entrepreneurs, TPE, PME, startups SaaS :<br/> on vous propulse dans l'ère du digital avec des solutions innovantes.
          </motion.h3>
          <div className="flex flex-wrap items-center mt-10 gap-4">
            <Link to="/about" className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-bold transition-all px-8 py-4 rounded-full border border-white/10 bg-white/5 hover:bg-primary hover:text-dark hover:border-primary group">
              En savoir plus <CornerRightDown className="ml-2 w-5 h-5 group-hover:translate-y-1 transition-transform" />
            </Link>
            <Link to="/contact" className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-bold transition-all px-8 py-4 rounded-full border border-primary text-primary hover:bg-primary hover:text-dark group">
              Contactez-nous <MessageCircle className="ml-2 w-5 h-5 group-hover:scale-110 transition-transform" />
            </Link>
          </div>
        </div>
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="relative md:w-2/5 lg:w-4/12 mt-12 md:mt-0"
        >
          <IconCloud />
        </motion.div>
      </section>

      {/* About Section - DARK THEMED */}
      <section className="mt-20 px-4 py-32 md:px-10 lg:px-24 lg:flex lg:gap-x-16 bg-neutral-900/40 text-white rounded-[60px] mx-4 relative overflow-hidden border border-white/5" id="about">
        <div className="md:w-4/5 lg:w-2/5 lg:mt-6 z-10 relative">
          <h3 className="font-bold text-primary text-3xl md:text-4xl lg:text-6xl mb-8 leading-tight">Qui sommes-nous ?</h3>
          <p className="mb-10 text-neutral-400 text-lg md:text-xl leading-relaxed">
            Digital Innovation, c'est une équipe dynamique et passionnée, dédiée à transformer vos idées en succès digital. Basée au Bénin, nous accompagnons entrepreneurs, TPE, PME et startups dans leur transformation numérique, avec des solutions créatives et sur mesure.
          </p>
          <Link to="/about" className="inline-flex items-center justify-center gap-2 text-sm font-bold transition-all px-8 py-4 rounded-full border-2 border-white/20 hover:border-primary hover:bg-primary hover:text-dark group">
            Découvrez notre histoire <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-2 transition-transform" />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 relative z-10 py-10 max-w-7xl lg:w-3/5 mx-auto gap-6 mt-12 lg:mt-0">
          {serviceCards.map((item, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="flex flex-col border border-white/10 p-8 relative group hover:bg-white/5 transition-all rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl bg-white/5 backdrop-blur-sm"
            >
               <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-primary group-hover:bg-primary-dark transition-colors" />
               <div className="mb-6 text-primary p-3 bg-primary/10 rounded-2xl w-fit group-hover:scale-110 transition-transform">
                 {item.icon}
               </div>
               <h4 className="text-xl font-bold mb-3 text-white group-hover:text-primary transition-colors">{item.title}</h4>
               <p className="text-base text-neutral-400 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Workflow Section */}
      <section className="py-32 px-4 md:px-10 lg:px-24">
        <div className="text-center mb-24 max-w-3xl mx-auto space-y-4">
          <span className="text-primary font-bold uppercase tracking-widest text-xs">Méthodologie</span>
          <h2 className="font-bold text-white text-3xl md:text-5xl lg:text-6xl">Un workflow efficace pour un projet réussi</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { title: "Écoute & Analyse", desc: "Nous commençons par vous écouter attentivement pour poser les bases du projet.", icon: <Users /> },
            { title: "Stratégie & Planification", desc: "Nous définissons une stratégie sur mesure et planifions chaque étape.", icon: <PieChart /> },
            { title: "Design & Création", desc: "Nos designers donnent vie à votre projet avec des visuels modernes.", icon: <PencilRuler /> },
            { title: "Développement & Implémentation", desc: "Nos développeurs transforment les concepts en réalité via un code propre.", icon: <Code2 /> },
            { title: "Tests & Optimisation", desc: "Nous testons tout en détail pour corriger les bugs et optimiser les performances.", icon: <Smartphone /> },
            { title: "Lancement & Suivi", desc: "Votre projet est mis en ligne et nous assurons un suivi régulier.", icon: <Rocket /> }
          ].map((item, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className="rounded-3xl border border-white/5 p-10 bg-white/5 hover:border-primary/50 transition-all group relative overflow-hidden"
            >
              <div className="absolute -right-8 -bottom-8 text-white/5 group-hover:text-primary/10 transition-colors">
                 {React.cloneElement(item.icon as React.ReactElement<any>, { size: 120 })}
              </div>
              <div className="w-14 h-14 p-4 mb-8 rounded-2xl bg-primary text-dark flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg shadow-primary/20">
                {item.icon}
              </div>
              <h4 className="font-bold text-primary text-xl mb-4">{item.title}</h4>
              <p className="text-neutral-400 text-sm leading-relaxed relative z-10">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="py-32 px-4 md:px-10 lg:px-24 lg:flex lg:gap-20 bg-black/40">
        <div className="mb-14 lg:w-2/5">
          <span className="text-primary font-bold uppercase tracking-widest text-xs mb-4 block">Aide & Support</span>
          <h3 className="font-bold text-white text-3xl md:text-5xl lg:text-6xl mb-8 leading-tight">Questions fréquemment posées</h3>
          <p className="text-neutral-500 mb-10 text-lg">Vous ne trouvez pas votre réponse ? Notre équipe est disponible pour vous aider en direct.</p>
          <Link to="/contact" className="inline-flex items-center justify-center gap-2 px-10 py-4 rounded-full border-2 border-primary text-primary hover:bg-primary hover:text-dark font-bold transition-all group">
            Contactez le support <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
        <div className="lg:w-3/5 space-y-6">
          {faqs.map((faq, i) => (
            <div key={i} className="glass-card rounded-[32px] overflow-hidden border border-white/5">
              <button 
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="flex justify-between items-center w-full text-left p-8 group transition-colors hover:bg-white/5"
              >
                <div className="flex items-center">
                  <span className="font-black text-2xl text-primary/30 mr-6">{String(i + 1).padStart(2, '0')}</span>
                  <span className="font-bold text-lg md:text-xl text-white group-hover:text-primary transition-colors">{faq.q}</span>
                </div>
                <div className={`p-2 rounded-full bg-white/5 transition-transform duration-300 ${openFaq === i ? 'rotate-45 bg-primary/20 text-primary' : 'text-neutral-500'}`}>
                   <Plus className="w-6 h-6" />
                </div>
              </button>
              <AnimatePresence>
                {openFaq === i && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <p className="px-8 pb-8 text-neutral-400 text-lg leading-relaxed border-t border-white/5 pt-6">
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </section>

      {/* Latest Articles Section - NEW */}
      <section className="py-32 px-4 md:px-10 lg:px-24">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="space-y-4">
            <span className="text-primary font-bold uppercase tracking-widest text-xs">Blog & Actualités</span>
            <h2 className="font-bold text-white text-3xl md:text-5xl lg:text-6xl leading-tight">Derniers articles</h2>
          </div>
          <Link to="/blog" className="text-primary font-bold flex items-center gap-2 hover:gap-4 transition-all pb-2 border-b border-primary/20">
            Voir tout le blog <ArrowRight className="w-5 h-5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {articles.map((article, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className="glass-card rounded-[32px] p-8 border border-white/5 flex flex-col h-full group hover:border-primary/30 transition-all relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
                <BookOpen className="w-16 h-16 text-primary" />
              </div>
              
              <div className="flex items-center gap-2 text-primary text-xs font-bold uppercase tracking-tighter mb-6 bg-primary/10 w-fit px-3 py-1 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                {article.category}
              </div>
              
              <h4 className="text-xl font-bold text-white mb-4 group-hover:text-primary transition-colors">
                {article.title}
              </h4>
              
              <p className="text-neutral-500 text-sm leading-relaxed mb-8 flex-grow">
                {article.desc}
              </p>
              
              <div className="pt-6 border-t border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-2 text-neutral-600 text-xs">
                  <Calendar className="w-3.5 h-3.5" />
                  {article.date}
                </div>
                <button className="text-primary font-bold text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
                  Lire plus <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 px-4 lg:px-10">
        <div className="relative flex items-center justify-center h-[80vh] overflow-hidden rounded-[60px] group">
          <img 
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=2070" 
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
            alt="Collaboration"
          />
          <div className="absolute inset-0 bg-dark/90" />
          <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/40 to-transparent" />
          
          <div className="relative z-10 text-center p-8 max-w-4xl mx-auto space-y-10">
            <motion.h2 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="font-black text-white text-4xl md:text-6xl lg:text-8xl leading-none"
            >
              Prêt à transformer vos <span className="text-primary italic">idées</span> en succès ?
            </motion.h2>
            <p className="text-xl md:text-2xl text-neutral-300 font-medium max-w-2xl mx-auto">
              Faites le premier pas aujourd'hui. Notre équipe d'experts est prête à propulser votre business.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
               <Link to="/contact" className="inline-flex items-center justify-center gap-2 px-12 py-5 rounded-2xl bg-primary text-dark font-black text-lg hover:bg-primary-dark transition-all shadow-xl shadow-primary/20">
                 Démarrer un projet <ArrowRight className="ml-2 w-6 h-6" />
               </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
