import React, { useState, useEffect } from 'react';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { HERO_SLIDES } from '../constants';

const Hero: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  const handleSlideChange = (newIndex: number) => {
    setIsExiting(true);
    setTimeout(() => {
      setCurrentIndex(newIndex);
      setIsExiting(false);
    }, 300);
  };

  const nextSlide = () => {
    handleSlideChange((currentIndex + 1) % HERO_SLIDES.length);
  };

  const prevSlide = () => {
    handleSlideChange((currentIndex - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const currentSlide = HERO_SLIDES[currentIndex];

  return (
    <div className="relative overflow-hidden bg-white pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-12 items-center">
          
          <div className={`mb-12 lg:mb-0 transition-all duration-500 ${isExiting ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}>
            <h1 className="text-5xl lg:text-7xl font-extrabold text-gray-900 leading-tight mb-6">
              {currentSlide.title.split('&').map((part, i) => (
                <React.Fragment key={i}>
                  {i === 1 ? <span className="text-rose-500">& </span> : null}
                  {i === 1 ? <span className="text-rose-500">{part}</span> : part}
                </React.Fragment>
              ))}
            </h1>
            <p className="text-lg text-gray-500 max-w-lg mb-10">
              {currentSlide.subtitle}
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-rose-500 text-white px-8 py-4 rounded-xl font-bold hover:bg-rose-600 transition-all active:scale-95 shadow-lg shadow-rose-200">
                Book a Table
              </button>
            </div>

            {/* Thumbnails */}
            <div className="mt-16 flex gap-4">
              {HERO_SLIDES.map((slide, idx) => (
                <button 
                  key={slide.id}
                  onClick={() => handleSlideChange(idx)}
                  className={`w-16 h-16 rounded-2xl overflow-hidden border-2 transition-all duration-300 ${currentIndex === idx ? 'border-rose-500 scale-110 shadow-lg ring-4 ring-rose-50' : 'border-transparent opacity-60 hover:opacity-100'}`}
                >
                  <img src={slide.image} alt="thumbnail" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          <div className="relative">
            {/* Visual Decoration */}
            <div className="absolute -bottom-10 -left-10 z-0 hidden lg:block">
              <svg width="200" height="200" viewBox="0 0 200 200" fill="none" className="text-rose-400 opacity-20">
                <path d="M10 10C50 150 150 50 190 190" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                <path d="M180 170L190 190L170 185" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </div>

            <div className="relative z-10 bg-gray-900 rounded-[3rem] p-4 lg:p-8 aspect-square overflow-hidden shadow-2xl group">
              {/* Main Image Container */}
              <div className="w-full h-full relative">
                {HERO_SLIDES.map((slide, idx) => (
                   <img 
                    key={slide.id}
                    src={slide.image} 
                    alt={slide.id} 
                    className={`absolute inset-0 w-full h-full object-cover rounded-[2rem] transition-all duration-700 ease-in-out ${currentIndex === idx ? 'opacity-100 scale-100 rotate-0' : 'opacity-0 scale-110 rotate-2'}`}
                  />
                ))}
              </div>

              {/* Navigation Arrows */}
              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-4 z-20">
                <button 
                  onClick={prevSlide}
                  className="bg-white/95 backdrop-blur-sm p-4 rounded-2xl shadow-xl hover:bg-rose-500 hover:text-white transition-all active:scale-90 text-gray-600 border border-gray-100"
                >
                  <ArrowLeft className="w-6 h-6" />
                </button>
                <button 
                  onClick={nextSlide}
                  className="bg-rose-500 p-4 rounded-2xl shadow-xl hover:bg-rose-600 text-white transition-all active:scale-90 border border-rose-400"
                >
                  <ArrowRight className="w-6 h-6" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;