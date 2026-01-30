
import React from 'react';
import { Facebook, Instagram, MessageCircle, MoreHorizontal } from 'lucide-react';
import { Link } from 'react-router-dom';

const Header: React.FC = () => {
  return (
    <header className="flex justify-between items-center border-b border-neon2 mb-10 mx-auto w-11/12 md:px-10 lg:px-20 py-4 lg:py-6 sticky top-0 bg-dark/80 backdrop-blur-md z-50">
      <Link to="/" className="text-md lg:text-lg text-primary font-fira-code font-bold hover:opacity-80 transition-opacity">
        Digital Innovation
      </Link>
      <div className="flex space-x-4">
        <a href="https://facebook.com/digitalinnovationbj" target="_blank" rel="noopener noreferrer" className="text-neutral-400 hover:text-primary transition-colors">
          <Facebook className="w-5 h-5 md:w-6 md:h-6" />
        </a>
        <a href="https://instagram.com/digitalinnovationbj" target="_blank" rel="noopener noreferrer" className="text-neutral-400 hover:text-primary transition-colors">
          <Instagram className="w-5 h-5 md:w-6 md:h-6" />
        </a>
        <a href="https://wa.me/22966360300" target="_blank" rel="noopener noreferrer" className="text-neutral-400 hover:text-primary transition-colors">
          <MessageCircle className="w-5 h-5 md:w-6 md:h-6" />
        </a>
        <a href="#" target="_blank" rel="noopener noreferrer" className="text-neutral-400 hover:text-primary transition-colors">
          <MoreHorizontal className="w-5 h-5 md:w-6 md:h-6" />
        </a>
      </div>
    </header>
  );
};

export default Header;
