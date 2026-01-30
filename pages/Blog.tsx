
import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Calendar, User, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Blog: React.FC = () => {
  const posts = [
    { id: '1', title: "Introduction à React", excerpt: "Découvrez les bases de la bibliothèque JavaScript la plus populaire pour le web moderne.", date: "23 avril 2025", author: "Digital Innovation", img: "https://picsum.photos/800/400?random=20" },
    { id: '2', title: "L'importance du SEO", excerpt: "Pourquoi le référencement naturel est vital pour la survie et la croissance de votre business.", date: "20 avril 2025", author: "Digital Innovation", img: "https://picsum.photos/800/400?random=21" },
    { id: '3', title: "Cloud Computing 2025", excerpt: "Les tendances majeures du cloud et comment elles transforment l'infrastructure des entreprises.", date: "15 avril 2025", author: "Digital Innovation", img: "https://picsum.photos/800/400?random=22" },
    { id: '4', title: "Cybersécurité en TPE", excerpt: "Guide pratique pour protéger vos données contre les cyberattaques de plus en plus sophistiquées.", date: "10 avril 2025", author: "Digital Innovation", img: "https://picsum.photos/800/400?random=23" },
  ];

  return (
    <div className="space-y-24 pb-20">
      {/* Header */}
      <section className="flex flex-col gap-y-6 items-center text-center max-w-4xl mx-auto mt-20 px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-xs font-black uppercase tracking-[0.3em] text-primary bg-primary/10 px-6 py-2 rounded-full border border-primary/20"
        >
          Blog & Actualités
        </motion.div>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-none">
          Digital Blog
        </h1>
        <div className="flex items-center gap-3 text-neutral-500 font-bold">
          <Link to="/" className="hover:text-primary transition-colors">Accueil</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-white">Blog</span>
        </div>
      </section>

      {/* Posts List */}
      <section className="px-6 md:px-10 lg:px-24">
        <div className="space-y-12 max-w-6xl mx-auto">
          {posts.map((post, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col md:flex-row bg-white/[0.03] border border-white/5 rounded-[40px] overflow-hidden hover:border-primary/30 transition-all group backdrop-blur-sm"
            >
              <div className="md:w-1/3 h-64 md:h-auto overflow-hidden">
                <img 
                  src={post.img} 
                  alt={post.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                />
              </div>
              <div className="p-8 md:p-12 md:w-2/3 flex flex-col justify-between space-y-8">
                <div className="space-y-4">
                  <div className="flex items-center gap-6 text-[10px] font-black text-neutral-500 uppercase tracking-widest">
                    <span className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-primary" /> 
                      {post.date}
                    </span>
                    <span className="flex items-center gap-2">
                      <User className="w-4 h-4 text-primary" /> 
                      {post.author}
                    </span>
                  </div>
                  <h2 className="text-3xl font-black text-white group-hover:text-primary transition-colors leading-tight">
                    {post.title}
                  </h2>
                  <p className="text-neutral-400 leading-relaxed text-lg">
                    {post.excerpt}
                  </p>
                </div>
                <Link 
                  to={`/blog/${post.id}`} 
                  className="inline-flex items-center gap-2 text-primary font-black group-hover:gap-4 transition-all text-sm uppercase tracking-widest"
                >
                  Lire l'article <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
      
      {/* Newsletter Placeholder */}
      <section className="px-6 md:px-10 lg:px-24 py-20 max-w-7xl mx-auto">
        <div className="bg-primary/10 border border-primary/20 rounded-[50px] p-12 md:p-20 text-center space-y-8">
          <h3 className="text-3xl md:text-5xl font-black text-white">Restez à l'affût de l'innovation.</h3>
          <p className="text-neutral-400 max-w-xl mx-auto text-lg">Inscrivez-vous à notre newsletter pour recevoir nos derniers articles et conseils d'experts directement dans votre boîte mail.</p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Votre email" 
              className="bg-white/5 border border-white/10 rounded-2xl px-6 py-4 flex-grow text-white outline-none focus:border-primary transition-colors"
            />
            <button className="bg-primary text-dark font-black px-8 py-4 rounded-2xl hover:bg-white transition-colors">
              S'abonner
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Blog;
