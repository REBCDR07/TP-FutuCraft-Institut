
import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, MessageCircle, MoreHorizontal } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-secondary py-14 px-4 md:px-10 lg:px-24 mt-20">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap justify-between gap-10 md:gap-0">
          <div className="w-full md:w-1/2 mb-6 md:mb-0">
            <h1 className="font-bold font-fira-code text-xl md:text-2xl mb-5 text-primary">Digital Innovation</h1>
            <p className="mb-4 text-neutral-400">Élevons les normes du numérique.</p>
            <p className="mb-4 text-neutral-400 italic">Let's raise digital standards.</p>
            <div className="mt-4 bg-dark text-primary py-4 px-8 rounded-lg w-fit border border-primary/20 shadow-[0_0_20px_rgba(0,242,255,0.1)]">
              <p className="mb-4 text-sm"><span class="font-semibold">Email :</span> digitalinnovationbj@gmail.com</p>
              <p className="text-sm"><span class="font-semibold">Numéro :</span> +229 01 6636 0300</p>
            </div>
          </div>
          <div className="w-full md:w-1/2">
            <h2 className="font-bold text-xl md:text-2xl mb-5 text-white">Entrer en contact</h2>
            <p className="mb-4 text-neutral-400">Agence web et marketing digital à Cotonou, Bénin. <br/>Suivez-nous sur les réseaux sociaux :</p>
            <div className="flex space-x-4">
              <a href="https://www.facebook.com/digitalinnovationbj" target="_blank" rel="noopener noreferrer" className="p-2 bg-dark/50 border border-white/10 rounded-full hover:text-primary hover:border-primary transition-all">
                <Facebook className="w-6 h-6" />
              </a>
              <a href="https://www.instagram.com/digitalinnovationbj" target="_blank" rel="noopener noreferrer" className="p-2 bg-dark/50 border border-white/10 rounded-full hover:text-primary hover:border-primary transition-all">
                <Instagram className="w-6 h-6" />
              </a>
              <a href="https://wa.me/22966360300" target="_blank" rel="noopener noreferrer" className="p-2 bg-dark/50 border border-white/10 rounded-full hover:text-primary hover:border-primary transition-all">
                <MessageCircle className="w-6 h-6" />
              </a>
              <a href="#" target="_blank" rel="noopener noreferrer" className="p-2 bg-dark/50 border border-white/10 rounded-full hover:text-primary hover:border-primary transition-all">
                <MoreHorizontal className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-white/10 pt-8 text-center text-xs md:flex justify-between text-neutral-500">
          <p>© 2025 Digital Innovation. Tous droits réservés.</p>
          <Link to="/mentions-legales" className="underline hover:text-primary">Mentions légales</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
