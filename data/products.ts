import { Product } from '../types';

export const products: Product[] = [
  {
    id: 1,
    slug: 'fresh-apples',
    name: 'Fresh Apples',
    category: 'Fruits',
    price: 200,
    image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=800&q=80',
    description: 'Crisp and juicy apples sourced locally. Perfect for snacks, salads, or baking.',
    keywords: 'buy fresh apples Nairobi, fresh fruits, supermarket, healthy snacks'
  },
  {
    id: 2,
    slug: 'milk-1l',
    name: 'Milk 1L',
    category: 'Dairy',
    price: 120,
    image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=800&q=80',
    description: 'Fresh cow milk packed daily. Rich in calcium and essential vitamins.',
    keywords: 'buy milk online Nairobi, fresh dairy, supermarket, cow milk'
  },
  {
    id: 3,
    slug: 'brown-bread',
    name: 'Brown Bread',
    category: 'Bakery',
    price: 50,
    image: 'https://images.unsplash.com/photo-1509440159596-0249088b7280?auto=format&fit=crop&w=800&q=80',
    description: 'Soft and healthy brown bread baked fresh every morning. High fiber content.',
    keywords: 'buy brown bread Nairobi, bakery, fresh bread, whole wheat'
  },
  {
    id: 4,
    slug: 'orange-juice-1l',
    name: 'Orange Juice 1L',
    category: 'Beverages',
    price: 180,
    image: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?auto=format&fit=crop&w=800&q=80',
    description: 'Natural orange juice with no added sugar. 100% real fruit juice.',
    keywords: 'fresh orange juice Nairobi, beverages, supermarket, vitamin c'
  },
  {
    id: 5,
    slug: 'eggs-12pcs',
    name: 'Eggs 12pcs',
    category: 'Dairy',
    price: 250,
    image: 'https://images.unsplash.com/photo-1506976785307-8732e854ad03?auto=format&fit=crop&w=800&q=80',
    description: 'Free-range farm eggs. Nutrient-rich and perfect for breakfast.',
    keywords: 'buy eggs Nairobi, fresh eggs, supermarket, farm fresh'
  },
  {
    id: 6,
    slug: 'bananas',
    name: 'Bananas',
    category: 'Fruits',
    price: 150,
    image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=800&q=80',
    description: 'Ripe and sweet bananas. Great source of potassium and energy.',
    keywords: 'buy bananas Nairobi, fresh fruits, supermarket, sweet bananas'
  },
  {
    id: 7,
    slug: 'cheddar-cheese-200g',
    name: 'Cheddar Cheese 200g',
    category: 'Dairy',
    price: 350,
    image: 'https://images.unsplash.com/photo-1618164436241-4473940d1f5c?auto=format&fit=crop&w=800&q=80',
    description: 'High-quality aged cheddar cheese with a rich, sharp flavor.',
    keywords: 'buy cheese Nairobi, dairy, supermarket, cheddar'
  },
  {
    id: 8,
    slug: 'rice-5kg',
    name: 'Rice 5kg',
    category: 'Grains',
    price: 700,
    image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=800&q=80',
    description: 'Premium long-grain rice. Fluffy, aromatic, and easy to cook.',
    keywords: 'buy rice Nairobi, supermarket, grains, basmati rice'
  },
  {
    id: 9,
    slug: 'chocolate-biscuits',
    name: 'Chocolate Biscuits',
    category: 'Snacks',
    price: 120,
    image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=800&q=80',
    description: 'Delicious chocolate-flavored biscuits. A perfect treat for tea time.',
    keywords: 'buy biscuits Nairobi, snacks, supermarket, chocolate cookies'
  },
  {
    id: 10,
    slug: 'tomato-paste-400g',
    name: 'Tomato Paste 400g',
    category: 'Pantry',
    price: 90,
    image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=800&q=80',
    description: 'Concentrated tomato paste for cooking rich stews and sauces.',
    keywords: 'buy tomato paste Nairobi, pantry, supermarket, cooking ingredients'
  }
];

export const categories = Array.from(new Set(products.map(p => p.category)));
