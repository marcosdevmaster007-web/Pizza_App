import { Pizza } from '@/data/menuData';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';

interface PizzaCardProps {
  pizza: Pizza;
  onAddToCart: (pizza: Pizza) => void;
}

const PizzaCard = ({ pizza, onAddToCart }: PizzaCardProps) => {
  return (
    <div className="card-elevated group overflow-hidden rounded-2xl bg-card">
      {/* Image */}
      <div className="relative aspect-square overflow-hidden">
        <img 
          src={pizza.image} 
          alt={pizza.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        
        {/* Category Badge */}
        <div className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-semibold ${
          pizza.category === 'especial' 
            ? 'cheese-gradient text-secondary-foreground' 
            : 'bg-primary text-primary-foreground'
        }`}>
          {pizza.category === 'especial' ? '⭐ Especial' : 'Tradicional'}
        </div>
      </div>
      
      {/* Content */}
      <div className="p-4">
        <h3 className="mb-1 font-display text-xl font-semibold text-foreground">
          {pizza.name}
        </h3>
        <p className="mb-3 text-sm text-muted-foreground line-clamp-2">
          {pizza.description}
        </p>
        
        {/* Price */}
        <div className="mb-3 flex items-baseline gap-1">
          <span className="text-xs text-muted-foreground">a partir de</span>
          <span className="font-display text-2xl font-bold text-primary">
            R$ {pizza.prices.P.toFixed(2).replace('.', ',')}
          </span>
        </div>
        
        {/* Add Button */}
        <Button 
          variant="default" 
          className="w-full"
          onClick={() => onAddToCart(pizza)}
        >
          <Plus className="mr-2 h-4 w-4" />
          Adicionar
        </Button>
      </div>
    </div>
  );
};

export default PizzaCard;
