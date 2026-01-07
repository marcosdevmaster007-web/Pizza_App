import { useCartStore, useAdminStore } from '@/store/cartStore';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { ShoppingCart, Trash2, Plus, Minus, ArrowRight } from 'lucide-react';
import { sizeLabels, borderLabels } from '@/data/menuData';

interface CartDrawerProps {
  onCheckout: () => void;
}

const CartDrawer = ({ onCheckout }: CartDrawerProps) => {
  const { items, removeItem, updateQuantity, getTotal, getItemCount, clearCart } = useCartStore();
  const { deliveryFee } = useAdminStore();
  
  const subtotal = getTotal();
  const total = subtotal + (subtotal >= 50 ? 0 : deliveryFee);
  const freeDelivery = subtotal >= 50;

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="cart" size="lg" className="fixed bottom-6 right-6 z-50 shadow-xl">
          <ShoppingCart className="mr-2 h-5 w-5" />
          <span className="mr-2">Carrinho</span>
          {getItemCount() > 0 && (
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
              {getItemCount()}
            </span>
          )}
        </Button>
      </SheetTrigger>
      
      <SheetContent className="flex w-full flex-col sm:max-w-lg">
        <SheetHeader>
          <SheetTitle className="font-display text-2xl">
            🛒 Seu Carrinho
          </SheetTitle>
        </SheetHeader>
        
        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center text-center">
            <div className="mb-4 text-6xl">🍕</div>
            <p className="text-lg font-medium text-foreground">Carrinho vazio</p>
            <p className="text-sm text-muted-foreground">
              Adicione pizzas deliciosas ao seu pedido!
            </p>
          </div>
        ) : (
          <>
            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto py-4">
              <div className="space-y-4">
                {items.map((item) => (
                  <div 
                    key={item.id} 
                    className="flex gap-4 rounded-xl bg-muted p-3"
                  >
                    {/* Image */}
                    {item.pizza && (
                      <img 
                        src={item.pizza.image} 
                        alt={item.pizza.name}
                        className="h-20 w-20 rounded-lg object-cover"
                      />
                    )}
                    
                    {/* Details */}
                    <div className="flex-1">
                      <h4 className="font-display font-semibold">
                        {item.pizza?.name || item.drink?.name}
                      </h4>
                      
                      {item.size && (
                        <p className="text-xs text-muted-foreground">
                          {sizeLabels[item.size]} • {borderLabels[item.border || 'normal'].split(' ')[0]} {borderLabels[item.border || 'normal'].split(' ')[1]}
                        </p>
                      )}
                      
                      {item.notes && (
                        <p className="text-xs text-muted-foreground italic">
                          Obs: {item.notes}
                        </p>
                      )}
                      
                      <div className="mt-2 flex items-center justify-between">
                        {/* Quantity Controls */}
                        <div className="flex items-center gap-2">
                          <Button 
                            variant="outline" 
                            size="icon" 
                            className="h-7 w-7"
                            onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                          >
                            <Minus className="h-3 w-3" />
                          </Button>
                          <span className="w-6 text-center text-sm font-medium">
                            {item.quantity}
                          </span>
                          <Button 
                            variant="outline" 
                            size="icon" 
                            className="h-7 w-7"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          >
                            <Plus className="h-3 w-3" />
                          </Button>
                        </div>
                        
                        {/* Price & Remove */}
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-primary">
                            R$ {item.totalPrice.toFixed(2).replace('.', ',')}
                          </span>
                          <Button 
                            variant="ghost" 
                            size="icon"
                            className="h-7 w-7 text-destructive hover:bg-destructive/10"
                            onClick={() => removeItem(item.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Summary */}
            <div className="border-t border-border pt-4">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>R$ {subtotal.toFixed(2).replace('.', ',')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Taxa de entrega</span>
                  <span className={freeDelivery ? 'text-accent font-medium' : ''}>
                    {freeDelivery ? 'GRÁTIS' : `R$ ${deliveryFee.toFixed(2).replace('.', ',')}`}
                  </span>
                </div>
                {!freeDelivery && (
                  <p className="text-xs text-muted-foreground">
                    Faltam R$ {(50 - subtotal).toFixed(2).replace('.', ',')} para entrega grátis!
                  </p>
                )}
              </div>
              
              <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
                <div>
                  <p className="text-sm text-muted-foreground">Total</p>
                  <p className="font-display text-2xl font-bold text-primary">
                    R$ {total.toFixed(2).replace('.', ',')}
                  </p>
                </div>
                <Button variant="hero" size="lg" onClick={onCheckout}>
                  Finalizar
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
};

export default CartDrawer;
