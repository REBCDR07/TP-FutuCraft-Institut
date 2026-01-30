
import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Calendar, User, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Blog: React.FC = () => {
  const posts = [
    { id: '1', title: "Introduction à React", excerpt: "Découvrez les bases de la bibliothèque JavaScript la plus populaire.", date: "23 avril 2025", author: "Digital Innovation", img: "https://picsum.photos/800/400?code" },
    { id: '2', title: "L'importance du SEO", excerpt: "Pourquoi le référencement naturel est vital pour votre business.", date: "20 avril 2025", author: "Digital Innovation", img: "https://picsum.photos/800/400?marketing" },
    { id: '3', title: "Cloud Computing 2025", excerpt: "Les tendances majeures du cloud pour l'année à venir.", date: "15 avril 2025", author: "Digital Innovation", img: "https://picsum.photos/800/400?server" },
    { id: '4', title: "Cybersécurité en TPE", excerpt: "Comment protéger vos données contre les attaques modernes.", date: "10 avril 2025", author: "Digital Innovation", img: "https://picsum.photos/800/400?security" },
  ];

  return (
    <div className="space-y-24">
      {/* Header */}
      <section className="flex flex-col gap-y-4 items-center text-center md:w-2/3 md:mx-auto mt-20 px-4">
        <h1 className="text-4xl font-bold md:text-5xl lg:text-7xl text-primary">Digital Blog</h1>
        <div className="flex items-center gap-2 text-neutral-500">
          <Link to="/" className="hover:text-primary transition-colors">Accueil</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-neutral-300">Blog</span>
        </div>
      </section>

      {/* Posts List */}
      <section className="px-4 md:px-10 lg:px-24 pb-20">
        <div className="space-y-12 max-w-6xl mx-auto">
          {posts.map((post, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex flex-col md:flex-row bg-white/5 border border-white/5 rounded-3xl overflow-hidden hover:border-primary/30 transition-all group"
            >
              <div className="md:w-1/3 h-64 md:h-auto overflow-hidden">
                <img src={post.img} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-8 md:w-2/3 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-6 text-xs text-neutral-500 uppercase tracking-widest">
                    <span className="flex items-center gap-2"><Calendar className="w-4 h-4 text-primary" /> {post.date}</span>
                    <span className="flex items-center gap-2"><User className="w-4 h-4 text-primary" /> {post.author}</span>
                  </div>
                  <h2 className="text-2xl font-bold group-hover:text-primary transition-colors">{post.title}</h2>
                  <p className="text-neutral-400 leading-relaxed">{post.excerpt}</p>
                </div>
                <Link to={`/blog/${post.id}`} className="text-primary font-bold flex items-center gap-2 hover:gap-4 transition-all">
                  Lire l'article <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Blog;
