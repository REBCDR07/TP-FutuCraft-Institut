
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, PanInfo } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

interface TestimonialData {
  id: number;
  clientName: string;
  clientTitle: string;
  clientCompany: string;
  imageUrl: string;
  testimonial: string;
  rating: number;
}

const testimonialData: TestimonialData[] = [
  {
    id: 1,
    clientName: "Marie Dubois",
    clientTitle: "Directrice Marketing",
    clientCompany: "TechStart Solutions",
    imageUrl: "https://i.pravatar.cc/150?img=1",
    testimonial: "Digital Innovation a transformé notre présence en ligne. Notre trafic a augmenté de 150% en seulement 3 mois. L'équipe est professionnelle et réactive.",
    rating: 5,
  },
  {
    id: 2,
    clientName: "Jean Martin",
    clientTitle: "PDG",
    clientCompany: "E-Commerce Hub",
    imageUrl: "https://i.pravatar.cc/150?img=2",
    testimonial: "Une agence exceptionnelle qui comprend vraiment nos besoins. Nos conversions ont doublé grâce à leur stratégie digitale. Je les recommande vivement!",
    rating: 5,
  },
  {
    id: 3,
    clientName: "Sarah Chen",
    clientTitle: "Responsable Développement",
    clientCompany: "Innovation Labs",
    imageUrl: "https://i.pravatar.cc/150?img=3",
    testimonial: "Qualité exceptionnelle et délais respectés. L'équipe de Digital Innovation est créative et toujours à l'écoute. Un vrai partenaire stratégique.",
    rating: 5,
  },
  {
    id: 4,
    clientName: "Philippe Leclerc",
    clientTitle: "Fondateur",
    clientCompany: "Smart Retail",
    imageUrl: "https://i.pravatar.cc/150?img=4",
    testimonial: "Nos ventes ont augmenté de 200% après leur intervention. Ils ont modernisé notre plateforme et amélioré notre SEO. Résultats exceptionnels!",
    rating: 5,
  },
  {
    id: 5,
    clientName: "Emma Rossi",
    clientTitle: "Directrice Commerciale",
    clientCompany: "Beauty Brands",
    imageUrl: "https://i.pravatar.cc/150?img=5",
    testimonial: "Service client impeccable et expertise technique impressionnante. Digital Innovation a dépassé toutes nos attentes. Un investissement rentable!",
    rating: 5,
  },
];

const TestimonialCarousel: React.FC = () => {
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonialData.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [isPaused]);

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + testimonialData.length) % testimonialData.length);
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % testimonialData.length);
  };

  return (
    <div 
      className="relative w-full max-w-4xl mx-auto py-12 px-4"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="absolute top-0 left-1/2 -translate-x-1/2 opacity-5">
        <Quote size={200} fill="currentColor" />
      </div>

      <div className="relative overflow-hidden min-h-[400px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, x: 50, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -50, scale: 0.95 }}
            transition={{ duration: 0.6, ease: "circOut" }}
            className="flex flex-col items-center text-center space-y-8"
          >
            <div className="flex gap-1 justify-center">
              {[...Array(testimonialData[index].rating)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-primary text-primary" />
              ))}
            </div>

            <blockquote className="text-xl md:text-3xl font-medium text-white italic leading-relaxed">
              "{testimonialData[index].testimonial}"
            </blockquote>

            <div className="flex flex-col items-center gap-4">
              <img
                src={testimonialData[index].imageUrl}
                alt={testimonialData[index].clientName}
                className="w-16 h-16 rounded-full border-2 border-primary ring-4 ring-primary/20"
              />
              <div>
                <h4 className="text-lg font-bold text-white">{testimonialData[index].clientName}</h4>
                <p className="text-primary-light text-sm uppercase tracking-wider">
                  {testimonialData[index].clientTitle} — {testimonialData[index].clientCompany}
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-8 mt-12">
        <button
          onClick={handlePrev}
          className="p-3 rounded-full glass-card hover:bg-white/10 transition-colors text-white"
          aria-label="Previous"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <div className="flex gap-2">
          {testimonialData.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`h-1.5 transition-all duration-300 rounded-full ${
                i === index ? "w-8 bg-primary" : "w-2 bg-white/20"
              }`}
            />
          ))}
        </div>

        <button
          onClick={handleNext}
          className="p-3 rounded-full glass-card hover:bg-white/10 transition-colors text-white"
          aria-label="Next"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
};

export default TestimonialCarousel;
