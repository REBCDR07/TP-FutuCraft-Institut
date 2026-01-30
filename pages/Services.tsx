 
import React from 'react';
import { motion } from 'framer-motion';
import { 
  ChevronRight, 
  MonitorSmartphone, 
  ShoppingCart, 
  Cloud, 
  Smartphone, 
  PencilLine, 
  Palette, 
  PenTool, 
  TrendingUp, 
  Search, 
  Check, 
  ArrowRight,
  Zap,
  Layout,
  MousePointer2
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Services: React.FC = () => {
  const services = [
    { title: "Création de site vitrine", desc: "Design responsive, intégration CMS, et maintenance incluse pour mettre en valeur votre entreprise.", icon: <MonitorSmartphone /> },
    { title: "E-commerce", desc: "Création de boutiques en ligne avec paiement sécurisé, gestion des produits et design personnalisé.", icon: <ShoppingCart /> },
    { title: "SaaS", desc: "Développement de solutions SaaS sur mesure, évolutives et performantes.", icon: <Cloud /> },
    { title: "Application Mobile", desc: "Création d'applications mobiles natives (iOS & Android) pour une expérience utilisateur optimale.", icon: <Smartphone /> },
    { title: "Community Management", desc: "Gestion de vos réseaux sociaux, création de contenu engageant et animation de votre communauté.", icon: <PencilLine /> },
    { title: "Conception Graphique", desc: "Création de logos, chartes graphiques, supports visuels et identité de marque percutante.", icon: <Palette /> },
    { title: "UI/UX Design", desc: "Conception d'interfaces utilisateur intuitives et expériences utilisateur optimisées pour tous vos supports.", icon: <PenTool /> },
    { title: "Campagne Publicitaire", desc: "Mise en place de campagnes publicitaires efficaces sur les plateformes digitales pour atteindre vos objectifs.", icon: <TrendingUp /> },
    { title: "Référencement (SEO)", desc: "Optimisation de votre site web pour un meilleur positionnement dans les résultats de recherche.", icon: <Search /> }
  ];

  const pricing = [
    { 
      name: "Site vitrine", 
      price: "200 000 – 400 000 FCFA", 
      features: ["Design responsive", "5 pages max", "Intégration CMS", "Maintenance 1 an incluse"] 
    },
    { 
      name: "E-commerce", 
      price: "500 000 – 1 200 000 FCFA", 
      features: ["Catalogue produits", "Paiement sécurisé", "Design personnalisé", "Formation utilisateur"] 
    },
    { 
      name: "Application mobile", 
      price: "1 500 000 – 5 000 000 FCFA", 
      features: ["Design UI/UX", "Développement natif ou hybride", "Déploiement sur stores", "Tests de performance"] 
    },
    { 
      name: "SaaS", 
      price: "1 500 000 – 5 000 000 FCFA", 
      features: ["Développement sur mesure", "Gestion d'abonnements", "API sécurisées", "Hébergement cloud"] 
    },
    { 
      name: "Community Management", 
      price: "150 000 – 500 000 FCFA/mois", 
      features: ["Gestion de 2 à 4 réseaux sociaux", "Création de contenu", "Analyse mensuelle", "Engagement communautaire"] 
    },
    { 
      name: "Charte graphique", 
      price: "150 000 – 300 000 FCFA", 
      features: ["Logo + charte graphique", "Fichiers vectoriels", "Guide d'utilisation", "Visuels print/web"] 
    },
    { 
      name: "UI/UX Design", 
      price: "200 000 – 800 000 FCFA", 
      features: ["Wireframes interactifs", "Tests utilisateurs", "Maquettes haute fidélité", "Optimisation ergonomique"] 
    },
    { 
      name: "Campagne publicitaire", 
      price: "100 000 – 1 000 000 FCFA", 
      features: ["Création de visuels", "Diffusion ciblée", "Suivi des performances", "Optimisation en temps réel"] 
    },
    { 
      name: "Référencement (SEO)", 
      price: "100 000 – 800 000 FCFA/mois", 
      features: ["Audit technique", "Création de contenu SEO", "Backlinks qualitatifs", "Suivi des positions"] 
    }
  ];

  const scrollToPricing = () => {
    document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="space-y-32 relative">
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 blur-[150px] -z-10 rounded-full" />
      
      {/* Header */}
      <section className="flex flex-col gap-y-6 items-center text-center max-w-4xl mx-auto mt-20 px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-xs font-black uppercase tracking-[0.3em] text-primary bg-primary/10 px-6 py-2 rounded-full border border-primary/20"
        >
          Nos expertises à Digital Innovation
        </motion.div>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-none">
          Nos services
        </h1>
        <div className="flex items-center gap-3 text-neutral-500 font-bold mb-8">
          <Link to="/" className="hover:text-primary transition-colors">Accueil</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-white">Services</span>
        </div>
        <button 
          onClick={scrollToPricing}
          className="group inline-flex items-center gap-2 bg-white text-dark hover:bg-primary hover:text-white transition-all font-black py-4 px-10 rounded-2xl text-lg shadow-xl shadow-white/5"
        >
          Voir nos tarifs <MousePointer2 className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
        </button>
      </section>

      {/* Services Grid */}
      <section className="px-6 md:px-10 lg:px-24 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -10 }}
              className="p-10 rounded-[40px] border border-white/5 bg-white/[0.03] hover:border-primary/50 transition-all group relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary/0 via-primary to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="w-16 h-16 bg-primary text-dark rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform shadow-lg shadow-primary/20">
                {/* Fix: use any to allow size and strokeWidth props when cloning Lucide icons to avoid TS errors */}
                {React.cloneElement(s.icon as React.ReactElement<any>, { size: 32, strokeWidth: 2.5 })}
              </div>
              <h4 className="text-2xl font-bold mb-4 text-white group-hover:text-primary transition-colors">{s.title}</h4>
              <p className="text-neutral-400 leading-relaxed text-base font-medium">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Pricing - Total Black */}
      <section id="pricing" className="bg-black/60 backdrop-blur-sm text-white py-32 px-6 md:px-10 lg:px-24 rounded-[60px] mx-4 border border-white/5">
        <div className="max-w-7xl mx-auto space-y-20">
          <div className="text-center space-y-6">
            <span className="text-primary font-black uppercase tracking-widest text-xs">Transparence</span>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight">Nos Tarifs</h2>
            <p className="text-neutral-500 text-lg md:text-xl max-w-2xl mx-auto font-medium">Des solutions stratégiques adaptées à chaque étape de votre croissance.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {pricing.map((p, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className={`p-10 rounded-[40px] border flex flex-col justify-between transition-all relative overflow-hidden group ${
                  i === 1 || i === 2 
                    ? 'border-primary/40 bg-primary/5 shadow-2xl shadow-primary/5' 
                    : 'border-white/5 bg-white/5 hover:bg-white/[0.08]'
                }`}
              >
                <div>
                  <div className="flex justify-between items-start mb-8">
                    <h4 className={`text-sm font-black uppercase tracking-widest ${i % 3 === 1 ? 'text-primary' : 'text-neutral-500'}`}>
                      {p.name}
                    </h4>
                    <Zap className={`w-5 h-5 ${i % 3 === 1 ? 'text-primary animate-pulse' : 'text-neutral-700'}`} />
                  </div>
                  
                  <div className="mb-10">
                    <p className="text-3xl md:text-4xl font-black text-white leading-none tracking-tighter">
                      {p.price}
                    </p>
                    <div className="h-1 w-12 bg-primary mt-4 group-hover:w-full transition-all duration-500" />
                  </div>

                  <ul className="space-y-5 mb-12">
                    {p.features.map((f, j) => (
                      <li key={j} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-neutral-400 font-bold leading-tight">{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a 
                  href={`https://wa.me/2290166360300?text=Bonjour Digital Innovation, je suis intéressé par le forfait : ${p.name}`}
                  className={`w-full py-5 rounded-2xl font-black text-center flex items-center justify-center gap-3 transition-all ${
                    i % 3 === 1
                      ? 'bg-primary text-dark hover:bg-white hover:scale-[1.02]' 
                      : 'bg-white/10 text-white hover:bg-primary hover:text-dark hover:scale-[1.02]'
                  }`}
                >
                  Souscrire <ArrowRight className="w-5 h-5" />
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-6 text-center max-w-4xl mx-auto">
         <h3 className="text-4xl md:text-6xl font-black text-white mb-8">
           Prêt à élever vos <span className="text-primary italic">standards</span> ?
         </h3>
         <Link to="/contact" className="inline-flex items-center gap-4 bg-primary text-dark font-black py-6 px-12 rounded-3xl text-xl hover:scale-105 transition-transform shadow-2xl shadow-primary/20">
           Entrer en contact <ArrowRight className="w-6 h-6" />
         </Link>
      </section>
    </div>
  );
};

export default Services;
