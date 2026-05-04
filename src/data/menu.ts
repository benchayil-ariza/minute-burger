
export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'Best Sellers' | 'Buy 1 Take 1' | 'Premium Burgers' | 'Add-ons & Drinks';
  image: string;
  isPromo?: boolean;
}

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'b1t1-cheese',
    name: 'Buy 1 Take 1 Cheese Burger',
    description: 'Double the cheesy goodness. Two classic cheeseburgers for the price of one.',
    price: 85,
    category: 'Buy 1 Take 1',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=800',
    isPromo: true
  },
  {
    id: 'b1t1-bacon',
    name: 'Buy 1 Take 1 Bacon Burger',
    description: 'Crispy bacon and juicy patties. Perfect for sharing (or not).',
    price: 110,
    category: 'Buy 1 Take 1',
    image: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&q=80&w=800',
    isPromo: true
  },
  {
    id: 'premium-black-pepper',
    name: 'Black Pepper Roast Burger',
    description: 'Our signature premium burger with intense black pepper gravy.',
    price: 95,
    category: 'Premium Burgers',
    image: 'https://images.unsplash.com/photo-1521305916504-4a1121188589?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'best-classic',
    name: 'Minute Classic Burger',
    description: 'The one that started it all. Simple, fresh, and tasty.',
    price: 45,
    category: 'Best Sellers',
    image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'premium-double',
    name: 'Double Quarter Pounder',
    description: 'For the heavy hitters. Two massive patties with all the fixings.',
    price: 145,
    category: 'Premium Burgers',
    image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'side-fries',
    name: 'Large Crispy Fries',
    description: 'Golden, crispy, and perfectly salted. The best sidekick.',
    price: 55,
    category: 'Add-ons & Drinks',
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'drink-soda',
    name: 'Iced Cola (Large)',
    description: 'Ice-cold and refreshing soda to wash it all down.',
    price: 35,
    category: 'Add-ons & Drinks',
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f34a507a?auto=format&fit=crop&q=80&w=800'
  }
];
