
import React from 'react';
import { Home, HelpCircle, UserCog, PenTool, MessageSquare } from 'lucide-react';
import { NavItem } from './types';

export const NAV_ITEMS: NavItem[] = [
  { title: "Accueil", icon: <Home className="w-full h-full" />, href: "/" },
  { title: "À propos", icon: <HelpCircle className="w-full h-full" />, href: "/about" },
  { title: "Services", icon: <UserCog className="w-full h-full" />, href: "/services" },
  { title: "Blog", icon: <PenTool className="w-full h-full" />, href: "/blog" },
  { title: "Contact", icon: <MessageSquare className="w-full h-full" />, href: "/contact" }
];

export const TECH_ICONS = [
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/wordpress/wordpress-plain.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-plain.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/supabase/supabase-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-plain.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/facebook/facebook-original.svg",
];
