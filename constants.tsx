import { Dish, Review } from './types';

export const HERO_SLIDES = [
  {
    id: 'burger',
    image: 'https://i.imgur.com/L0Djt0s.png',
    title: 'Beef patty topped with melted cheese and crispy bacon',
    subtitle: 'stacked in a soft toasted bun for a rich, savory bite that’s bold, satisfying, and full of classic flavor.'
  },
  {
    id: 'milkshake',
    image: 'https://i.imgur.com/wRkRtdM.png',
    title: 'Thick & Creamy Strawberry Shakes',
    subtitle: 'Hand-spun with real strawberries and topped with a mountain of whipped cream. A classic diner staple.'
  },
  {
    id: 'waffles',
    image: 'https://i.imgur.com/gaSVZQE.png',
    title: 'Golden Waffles & Sunny Breakfast',
    subtitle: 'Two golden waffles served with sunny-side-up eggs, breakfast sausages, and pure maple syrup.'
  }
];

export const POPULAR_DISHES: Dish[] = [
  {
    id: '1',
    name: 'Classic Bacon Burger',
    description: 'Double beef patty with crispy bacon, cheddar cheese, and fresh lettuce on a toasted brioche bun.',
    price: 150.00,
    image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?q=80&w=400&auto=format&fit=crop',
    rating: 4.9,
    likes: '1.2k'
  },
  {
    id: '2',
    name: 'Strawberry Milkshake',
    description: 'Thick and creamy hand-spun shake made with real strawberries and premium vanilla ice cream.',
    price: 75.00,
    image: 'https://i.imgur.com/wRkRtdM.png',
    rating: 4.8,
    likes: '2.5k'
  },
  {
    id: '3',
    name: 'Belgian Waffle Combo',
    description: 'Light and airy Belgian waffles served with two eggs, sausages, and pure maple syrup.',
    price: 120.00,
    image: 'https://imgur.com/A9vbUd3.png',
    rating: 4.7,
    likes: '1.8k'
  }
];

export const REVIEWS: Review[] = [
  {
    id: '1',
    author: 'Mwansa Chilufya',
    role: 'Verified Customer',
    content: 'The burger was incredibly juicy and the delivery was faster than expected! Definitely my new favorite spot in town.',
    avatar: '',
    date: '15 Mar 2024',
    rating: 5
  },
  {
    id: '2',
    author: 'Kelvin Mumba',
    role: 'Verified Customer',
    content: 'The strawberry milkshake took me back to my childhood! Perfectly thick and made with real fruit. I will definitely be ordering again.',
    avatar: '',
    date: '12 Mar 2024',
    rating: 5
  },
  {
    id: '3',
    author: 'Zenaida Phiri',
    role: 'Verified Customer',
    content: 'Best waffles in town. The combination of sweet syrup and savory sausages is divine. Fast delivery too!',
    avatar: '',
    date: '10 Mar 2024',
    rating: 5
  }
];