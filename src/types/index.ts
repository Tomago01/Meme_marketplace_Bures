export interface Meme {
  id: string;
  name: string;
  url: string;
  width: number;
  height: number;
  box_count: number;
  rating: number;
  category: string;
  price: number;
}

export interface CartItem extends Meme {
  quantity: number;
}

export interface User {
  username: string;
  loggedIn: boolean;
}

export interface ApiResponse {
  success: boolean;
  data: Meme[];
  total?: number;
  error?: string;
}

export interface FilterState {
  searchTerm: string;
  selectedCategory: string;
  sortBy: string;
}

export interface DashboardStats {
  memeCount: number;
  categoryCount: number;
  cartCount: number;
  topMeme: {
    name: string;
    rating: number;
    id: string;
  } | null;
  loading: boolean;
  error: string | null;
}