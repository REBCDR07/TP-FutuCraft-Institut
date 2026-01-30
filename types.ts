
// Fix: Import React to resolve React.ReactNode namespace error
import React from 'react';

export interface NavItem {
  title: string;
  icon: React.ReactNode;
  href: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  designation: string;
  src: string;
}

export interface BlogPost {
  id: string;
  title: string;
  category: string;
  excerpt: string;
  date: string;
  author: string;
  image: string;
}