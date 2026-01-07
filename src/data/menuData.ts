import pizzaMargherita from '@/assets/pizza-margherita.jpg';
import pizzaCalabresa from '@/assets/pizza-calabresa.jpg';
import pizzaQuatroQueijos from '@/assets/pizza-quatro-queijos.jpg';
import pizzaPortuguesa from '@/assets/pizza-portuguesa.jpg';
import pizzaFrango from '@/assets/pizza-frango.jpg';

export interface Pizza {
  id: string;
  name: string;
  description: string;
  image: string;
  category: 'tradicional' | 'especial' | 'combo';
  prices: {
    P: number;
    M: number;
    G: number;
    F: number;
  };
}

export interface Drink {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
}

export interface CartItem {
  id: string;
  pizza?: Pizza;
  drink?: Drink;
  size?: 'P' | 'M' | 'G' | 'F';
  border?: 'normal' | 'recheada';
  quantity: number;
  notes?: string;
  totalPrice: number;
}

export interface OrderData {
  name: string;
  phone: string;
  address: string;
  paymentMethod: 'dinheiro' | 'pix' | 'cartao';
  items: CartItem[];
  total: number;
  notes?: string;
}

export const pizzas: Pizza[] = [
  {
    id: 'margherita',
    name: 'Margherita',
    description: 'Molho de tomate, mussarela de búfala, manjericão fresco e azeite',
    image: pizzaMargherita,
    category: 'tradicional',
    prices: { P: 29.90, M: 39.90, G: 49.90, F: 64.90 }
  },
  {
    id: 'calabresa',
    name: 'Calabresa',
    description: 'Calabresa fatiada, cebola, mussarela e orégano',
    image: pizzaCalabresa,
    category: 'tradicional',
    prices: { P: 32.90, M: 42.90, G: 52.90, F: 67.90 }
  },
  {
    id: 'quatro-queijos',
    name: 'Quatro Queijos',
    description: 'Mussarela, gorgonzola, parmesão e provolone',
    image: pizzaQuatroQueijos,
    category: 'especial',
    prices: { P: 36.90, M: 48.90, G: 58.90, F: 74.90 }
  },
  {
    id: 'portuguesa',
    name: 'Portuguesa',
    description: 'Presunto, ovo, cebola, ervilha, mussarela e azeitonas',
    image: pizzaPortuguesa,
    category: 'tradicional',
    prices: { P: 34.90, M: 44.90, G: 54.90, F: 69.90 }
  },
  {
    id: 'frango-catupiry',
    name: 'Frango com Catupiry',
    description: 'Frango desfiado, catupiry, milho e mussarela',
    image: pizzaFrango,
    category: 'especial',
    prices: { P: 36.90, M: 48.90, G: 58.90, F: 74.90 }
  }
];

export const drinks: Drink[] = [
  {
    id: 'coca-2l',
    name: 'Coca-Cola 2L',
    description: 'Refrigerante Coca-Cola 2 litros',
    price: 12.90,
    image: '🥤'
  },
  {
    id: 'guarana-2l',
    name: 'Guaraná 2L',
    description: 'Refrigerante Guaraná Antarctica 2 litros',
    price: 10.90,
    image: '🥤'
  },
  {
    id: 'suco-laranja',
    name: 'Suco de Laranja 1L',
    description: 'Suco natural de laranja',
    price: 14.90,
    image: '🧃'
  }
];

export const sizeLabels = {
  P: 'Pequena (4 fatias)',
  M: 'Média (6 fatias)',
  G: 'Grande (8 fatias)',
  F: 'Família (12 fatias)'
};

export const borderLabels = {
  normal: 'Borda Normal',
  recheada: 'Borda Recheada (+R$ 8,00)'
};

export const borderPrice = 8;
