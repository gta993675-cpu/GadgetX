
export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  rating: number;
  reviewsCount: number;
  isBestSeller?: boolean;
  saleTag?: string;
  description?: string;
}

export interface NavItem {
  label: string;
  href: string;
  isHighlight?: boolean;
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}
