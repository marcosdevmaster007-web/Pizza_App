import { useState } from 'react';
import { Pizza, sizeLabels, borderLabels, borderPrice } from '@/data/menuData';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Textarea } from '@/components/ui/textarea';
import { useCartStore } from '@/store/cartStore';
import { ShoppingCart, Minus, Plus } from 'lucide-react';

interface PizzaCustomizationModalProps {
  pizza: Pizza | null;
  isOpen: boolean;
  onClose: () => void;
}

const PizzaCustomizationModal = ({ pizza, isOpen, onClose }: PizzaCustomizationModalProps) => {
  const [size, setSize] = useState<'P' | 'M' | 'G' | 'F'>('M');
  const [border, setBorder] = useState<'normal' | 'recheada'>('normal');
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState('');
  
  const addItem = useCartStore((state) => state.addItem);

  if (!pizza) return null;

  const basePrice = pizza.prices[size];
  const borderAddition = border === 'recheada' ? borderPrice : 0;
  const unitPrice = basePrice + borderAddition;
  const totalPrice = unitPrice * quantity;

  const handleAddToCart = () => {
    addItem({
      id: pizza.id,
      pizza,
      size,
      border,
      quantity,
      notes,
      totalPrice
    });
    
    // Reset and close
    setSize('M');
    setBorder('normal');
    setQuantity(1);
    setNotes('');
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl">{pizza.name}</DialogTitle>
        </DialogHeader>
        
        {/* Pizza Image */}
        <div className="relative aspect-video overflow-hidden rounded-xl">
          <img 
            src={pizza.image} 
            alt={pizza.name}
            className="h-full w-full object-cover"
          />
        </div>
        
        <p className="text-sm text-muted-foreground">{pizza.description}</p>
        
        {/* Size Selection */}
        <div className="space-y-3">
          <Label className="font-display text-lg">Tamanho</Label>
          <RadioGroup value={size} onValueChange={(value) => setSize(value as typeof size)}>
            {(Object.keys(sizeLabels) as Array<keyof typeof sizeLabels>).map((s) => (
              <div key={s} className="flex items-center justify-between rounded-lg border border-border p-3 hover:bg-muted/50">
                <div className="flex items-center space-x-3">
                  <RadioGroupItem value={s} id={`size-${s}`} />
                  <Label htmlFor={`size-${s}`} className="cursor-pointer">
                    {sizeLabels[s]}
                  </Label>
                </div>
                <span className="font-semibold text-primary">
                  R$ {pizza.prices[s].toFixed(2).replace('.', ',')}
                </span>
              </div>
            ))}
          </RadioGroup>
        </div>
        
        {/* Border Selection */}
        <div className="space-y-3">
          <Label className="font-display text-lg">Borda</Label>
          <RadioGroup value={border} onValueChange={(value) => setBorder(value as typeof border)}>
            {(Object.keys(borderLabels) as Array<keyof typeof borderLabels>).map((b) => (
              <div key={b} className="flex items-center space-x-3 rounded-lg border border-border p-3 hover:bg-muted/50">
                <RadioGroupItem value={b} id={`border-${b}`} />
                <Label htmlFor={`border-${b}`} className="cursor-pointer">
                  {borderLabels[b]}
                </Label>
              </div>
            ))}
          </RadioGroup>
        </div>
        
        {/* Notes */}
        <div className="space-y-2">
          <Label className="font-display text-lg">Observações</Label>
          <Textarea 
            placeholder="Ex: sem cebola, bem assada..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="resize-none"
          />
        </div>
        
        {/* Quantity */}
        <div className="flex items-center justify-between">
          <Label className="font-display text-lg">Quantidade</Label>
          <div className="flex items-center gap-3">
            <Button 
              variant="outline" 
              size="icon"
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              disabled={quantity <= 1}
            >
              <Minus className="h-4 w-4" />
            </Button>
            <span className="w-8 text-center font-semibold">{quantity}</span>
            <Button 
              variant="outline" 
              size="icon"
              onClick={() => setQuantity(quantity + 1)}
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>
        </div>
        
        {/* Total & Add Button */}
        <div className="flex items-center justify-between border-t border-border pt-4">
          <div>
            <p className="text-sm text-muted-foreground">Total</p>
            <p className="font-display text-2xl font-bold text-primary">
              R$ {totalPrice.toFixed(2).replace('.', ',')}
            </p>
          </div>
          <Button variant="hero" size="lg" onClick={handleAddToCart}>
            <ShoppingCart className="mr-2 h-5 w-5" />
            Adicionar
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PizzaCustomizationModal;
