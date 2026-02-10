
import React from 'react';
import { Star, Heart } from 'lucide-react';
import { Dish } from '../types';

interface DishCardProps {
  dish: Dish;
}

const DishCard: React.FC<DishCardProps> = ({ dish }) => {
  return (
    <div className="group relative bg-white rounded-[2.5rem] p-6 pt-0 border border-transparent hover:border-rose-50 hover:shadow-2xl hover:shadow-rose-100 transition-all duration-500 ease-out">
      {/* Curved Image Container */}
      <div className="relative -mt-12 mb-6 flex justify-center">
        <div className="w-48 h-48 rounded-full overflow-hidden border-8 border-white shadow-xl transition-transform duration-500 group-hover:scale-105 group-hover:-translate-y-2">
          <img src={dish.image} alt={dish.name} className="w-full h-full object-cover" />
        </div>
        
        {/* Rating and Likes */}
        <div className="absolute top-1/2 -left-4 -translate-y-1/2 flex flex-col items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity delay-100">
           <div className="flex items-center gap-1 bg-white px-2 py-1 rounded-lg shadow-md border border-gray-50">
            <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
            <span className="text-[10px] font-bold text-gray-600">{dish.rating}</span>
           </div>
        </div>
        <div className="absolute top-1/2 -right-4 -translate-y-1/2 flex flex-col items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity delay-100">
           <div className="flex items-center gap-1 bg-white px-2 py-1 rounded-lg shadow-md border border-gray-50">
            <Heart className="w-3 h-3 text-rose-500" />
            <span className="text-[10px] font-bold text-gray-600">{dish.likes}</span>
           </div>
        </div>
      </div>

      <div className="text-center">
        <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-rose-500 transition-colors">{dish.name}</h3>
        <p className="text-gray-400 text-sm leading-relaxed mb-6">{dish.description}</p>
        
        <div className="flex items-center justify-between mt-auto">
          <p className="text-2xl font-bold text-gray-900">
            <span className="text-sm font-medium text-gray-400 mr-1">ZMW</span>
            {dish.price.toFixed(2)}
          </p>
          <button className="px-6 py-2 rounded-xl text-rose-500 font-bold border border-rose-50 hover:bg-rose-500 hover:text-white transition-all active:scale-95 shadow-sm">
            Book Order
          </button>
        </div>
      </div>
    </div>
  );
};

export default DishCard;
