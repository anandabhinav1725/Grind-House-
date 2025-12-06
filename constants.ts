import { MenuItem, Review, BusyTime } from './types';

export const LOCATION = {
  address: "P C Colony Rd, opp. Patliputra Sports Complex, Housing Board Colony, East Indira Nagar, Kankarbagh, Patna, Bihar 800020",
  phone: "095829 80008",
  rating: 4.4,
  reviewCount: 1536,
  priceRange: "₹200–600",
  mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3597.873264428135!2d85.155!3d25.608!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ed58f6e7c5b6b7%3A0x6b8c8f8f8f8f8f8f!2sThe%20Grind%20House!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
};

export const MENU_CATEGORIES = [
  "All",
  "Coffee",
  "Pizza",
  "Chinese",
  "Rice & Noodles",
  "Main Course"
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: '1',
    name: 'Cappuccino',
    price: 180,
    category: 'Coffee',
    image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=800&q=80',
    description: 'Rich espresso with steamed milk foam.',
    bestseller: true
  },
  {
    id: '2',
    name: 'Cold Coffee with Ice Cream',
    price: 220,
    category: 'Coffee',
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=800&q=80',
    description: 'Classic cold brew topped with vanilla scoop.',
    bestseller: true
  },
  {
    id: '3',
    name: 'Baby Corn Chilli',
    price: 240,
    category: 'Chinese',
    image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=800&q=80',
    description: 'Crispy fried baby corn tossed in spicy sauce.'
  },
  {
    id: '4',
    name: 'Chilli Chicken',
    price: 290,
    category: 'Chinese',
    image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=800&q=80',
    description: 'Spicy chicken chunks with bell peppers.',
    bestseller: true
  },
  {
    id: '5',
    name: 'Farmhouse Pizza',
    price: 350,
    category: 'Pizza',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80',
    description: 'Loaded with fresh veggies and mozzarella.'
  },
  {
    id: '6',
    name: 'Chicken Biryani',
    price: 320,
    category: 'Rice & Noodles',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80',
    description: 'Aromatic basmati rice cooked with spices.'
  },
  {
    id: '7',
    name: 'Brown Rice Combo',
    price: 280,
    category: 'Main Course',
    image: 'https://images.unsplash.com/photo-1596560548464-f010549b84d7?auto=format&fit=crop&w=800&q=80',
    description: 'Healthy brown rice served with curry.'
  }
];

export const REVIEWS: Review[] = [
  {
    id: '1',
    user: 'Amit Kumar',
    rating: 5,
    date: '2 days ago',
    comment: 'Awesome ambience and quality time spent here. The staff is very cooperative.',
    tags: ['Ambience', 'Staff']
  },
  {
    id: '2',
    user: 'Priya Singh',
    rating: 5,
    date: '1 week ago',
    comment: 'Best place for birthdays! The cold coffee is a must-try.',
    tags: ['Birthday', 'Coffee']
  },
  {
    id: '3',
    user: 'Rahul V.',
    rating: 3,
    date: '2 weeks ago',
    comment: 'Food quality is good but a bit pricey for the quantity. Salt was a bit high in the fries.',
    tags: ['Price', 'Food Quality']
  },
  {
    id: '4',
    user: 'Sneha Gupta',
    rating: 4,
    date: '3 weeks ago',
    comment: 'Lovely decor and vibes. Great for couples.',
    tags: ['Ambience', 'Couples']
  }
];

export const BUSY_TIMES: BusyTime[] = [
  { hour: '12 PM', percentage: 30 },
  { hour: '2 PM', percentage: 50 },
  { hour: '4 PM', percentage: 40 },
  { hour: '6 PM', percentage: 80 },
  { hour: '7 PM', percentage: 95 },
  { hour: '8 PM', percentage: 90 },
  { hour: '10 PM', percentage: 60 },
];

export const REVIEW_FILTERS = [
  "All", "Ambience", "Staff", "Food Quality", "Price", "Birthday"
];