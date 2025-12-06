export interface MenuItem {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  description?: string;
  bestseller?: boolean;
}

export interface Review {
  id: string;
  user: string;
  rating: number;
  date: string;
  comment: string;
  tags: string[];
}

export interface BusyTime {
  hour: string;
  percentage: number;
}