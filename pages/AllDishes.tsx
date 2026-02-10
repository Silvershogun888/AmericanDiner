
import React, { useEffect } from 'react';
import DishCard from '../components/DishCard';
import { POPULAR_DISHES } from '../constants';

const AllDishes: React.FC = () => {
  // Mocking extra dishes for a fuller menu
  const ALL_DISHES = [
    ...POPULAR_DISHES,
    {
      id: '4',
      name: 'BBQ Spare Ribs',
      description: 'Slow-cooked ribs basted in our signature spicy BBQ sauce.',
      price: 1850.50,
      image: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=400&auto=format&fit=crop',
      rating: 4.8,
      likes: '2.1k'
    },
    {
      id: '5',
      name: 'Cheesecake Slice',
      description: 'New York style creamy cheesecake with fresh strawberry drizzle.',
      price: 850.00,
      image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?q=80&w=400&auto=format&fit=crop',
      rating: 4.9,
      likes: '3.4k'
    },
    {
      id: '6',
      name: 'Southern Fried Chicken',
      description: 'Crispy seasoned chicken served with mashed potatoes and gravy.',
      price: 1200.00,
      image: 'https://images.unsplash.com/photo-1626645738196-c2a7c8d08f58?q=80&w=400&auto=format&fit=crop',
      rating: 4.7,
      likes: '1.9k'
    }
  ];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="py-24 bg-gray-50/50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-24">
          <h1 className="text-5xl font-extrabold text-gray-900 mb-6">
            Our Full <span className="text-rose-500">Menu</span>
          </h1>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            Explore our wide variety of authentic American diner favorites, from hearty breakfasts to mouth-watering burgers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-24 gap-x-8">
          {ALL_DISHES.map((dish) => (
            <DishCard key={dish.id} dish={dish} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default AllDishes;
