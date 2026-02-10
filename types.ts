
export interface Dish {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  rating: number;
  likes: string;
}

export interface Review {
  id: string;
  author: string;
  role: string;
  content: string;
  avatar: string;
  date: string;
  rating: number;
}
