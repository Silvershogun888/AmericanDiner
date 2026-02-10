import React, { useState } from 'react';
import { Star, ArrowLeft, ArrowRight, CheckCircle, User } from 'lucide-react';
import { REVIEWS } from '../constants';

const CustomerReaction: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  const handleReviewChange = (newIndex: number) => {
    setIsExiting(true);
    setTimeout(() => {
      setCurrentIndex(newIndex);
      setIsExiting(false);
    }, 300);
  };

  const nextReview = () => {
    handleReviewChange((currentIndex + 1) % REVIEWS.length);
  };

  const prevReview = () => {
    handleReviewChange((currentIndex - 1 + REVIEWS.length) % REVIEWS.length);
  };

  const review = REVIEWS[currentIndex];

  return (
    <section className="py-24 bg-white overflow-hidden relative">
      {/* Dot pattern background mimic */}
      <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <h2 className="text-4xl font-extrabold text-gray-900 mb-16">
          Customers <span className="relative inline-block">
            Reaction
            <svg className="absolute -bottom-2 left-0 w-full h-2 text-rose-500 opacity-30" viewBox="0 0 100 10" preserveAspectRatio="none">
              <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="4" fill="transparent" />
            </svg>
          </span>
        </h2>

        <div className={`bg-white rounded-[2rem] p-10 md:p-16 shadow-2xl shadow-gray-100 border border-gray-50 text-left relative transition-all duration-300 ${isExiting ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}>
          <div className="flex justify-between items-start mb-10">
            <div className="flex items-center gap-2 text-emerald-500 bg-emerald-50 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
              <CheckCircle className="w-3.5 h-3.5" />
              Verified Purchase
            </div>
            <span className="text-gray-400 text-sm font-medium">{review.date}</span>
          </div>

          <p className="text-gray-600 text-xl md:text-2xl italic leading-relaxed mb-12">
            "{review.content}"
          </p>

          <div className="flex items-center gap-6">
            <div className="relative">
              <div className="w-16 h-16 rounded-full border-4 border-white shadow-xl bg-rose-50 flex items-center justify-center text-rose-500">
                <User className="w-8 h-8" />
              </div>
              <div className="absolute -bottom-1 -right-1 bg-white p-1 rounded-full shadow-md">
                <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
              </div>
            </div>
            <div>
              <h4 className="text-lg font-bold text-gray-900">{review.author}</h4>
              <div className="flex gap-1 mt-2">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
            </div>
          </div>

          {/* Nav buttons as shown in brief */}
          <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 flex gap-4">
             <button 
              onClick={prevReview}
              className="bg-white p-4 rounded-xl shadow-lg border border-gray-50 text-gray-400 hover:text-rose-500 transition-all active:scale-90"
             >
               <ArrowLeft className="w-5 h-5" />
             </button>
             <button 
              onClick={nextReview}
              className="bg-rose-500 p-4 rounded-xl shadow-lg text-white hover:bg-rose-600 transition-all active:scale-90"
             >
               <ArrowRight className="w-5 h-5" />
             </button>
          </div>
        </div>
        
        {/* Pagination Dots */}
        <div className="mt-12 flex justify-center gap-2">
          {REVIEWS.map((_, idx) => (
            <button
              key={idx}
              onClick={() => handleReviewChange(idx)}
              className={`h-2 rounded-full transition-all duration-300 ${currentIndex === idx ? 'w-8 bg-rose-500' : 'w-2 bg-gray-200 hover:bg-rose-200'}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CustomerReaction;