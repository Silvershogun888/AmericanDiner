
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import DishCard from './DishCard';
import { POPULAR_DISHES } from '../constants';

const PopularDishes: React.FC = () => {
  return (
    <section className="py-24 bg-gray-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-24">
          <h2 className="text-4xl font-extrabold text-gray-900 mb-2">
            Our Popular <span className="relative inline-block">
              Dishes
              <svg className="absolute -bottom-2 left-0 w-full h-2 text-rose-500 opacity-30" viewBox="0 0 100 10" preserveAspectRatio="none">
                <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="4" fill="transparent" />
              </svg>
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-24 gap-x-8">
          {POPULAR_DISHES.map((dish) => (
            <DishCard key={dish.id} dish={dish} />
          ))}
        </div>

        <div className="mt-20 text-center">
          <Link 
            to="/dishes"
            className="inline-flex items-center gap-2 bg-rose-500 text-white px-10 py-4 rounded-2xl font-bold hover:bg-rose-600 transition-all active:scale-95 shadow-lg shadow-rose-200"
          >
            See All Dishes <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default PopularDishes;
