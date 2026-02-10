
import React, { useEffect } from 'react';
import Hero from '../components/Hero';
import PopularDishes from '../components/PopularDishes';
import CustomerReaction from '../components/CustomerReaction';

const Home: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main>
      <Hero />
      <PopularDishes />
      <CustomerReaction />
    </main>
  );
};

export default Home;
