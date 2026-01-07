import { useState } from 'react';
import { useCartStore, useAdminStore } from '@/store/cartStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { sizeLabels, borderLabels } from '@/data/menuData';
import { MessageCircle, ArrowLeft, CreditCard, Banknote, QrCode } from 'lucide-react';
import { z } from 'zod';
import { toast } from 'sonner';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const checkoutSchema = z.object({
  name: z.string().trim().min(2, 'Nome muito curto').max(100, 'Nome muito longo'),
  phone: z.string().trim().min(10, 'Telefone inválido').max(20, 'Telefone muito longo'),
  address: z.string().trim().min(10, 'Endereço muito curto').max(200, 'Endereço muito longo'),
});

const CheckoutModal = ({ isOpen, onClose }: CheckoutModalProps) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'dinheiro' | 'pix' | 'cartao'>('pix');
  const [orderNotes, setOrderNotes] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const { items, getTotal, clearCart } = useCartStore();
  const { whatsappNumber, deliveryFee } = useAdminStore();

  const subtotal = getTotal();
  const total = subtotal + (subtotal >= 50 ? 0 : deliveryFee);

  const generateWhatsAppMessage = () => {
    const itemsList = items.map(item => {
      if (item.pizza) {
        return `- Pizza ${item.pizza.name} ${sizeLabels[item.size!].split(' ')[0]} (${borderLabels[item.border!].split(' ')[0]} ${borderLabels[item.border!].split(' ')[1]}) x${item.quantity}${item.notes ? ` - Obs: ${item.notes}` : ''}`;
      }
      return `- ${item.drink?.name} x${item.quantity}`;
    }).join('\n');

    const paymentLabels = {
      dinheiro: 'Dinheiro',
      pix: 'Pix',
      cartao: 'Cartão'
    };

    const message = `🍕 NOVO PEDIDO 🍕

*Cliente:* ${name}
*Telefone:* ${phone}
*Endereço:* ${address}

*Pedido:*
${itemsList}

*Subtotal:* R$ ${subtotal.toFixed(2).replace('.', ',')}
*Entrega:* ${subtotal >= 50 ? 'GRÁTIS' : `R$ ${deliveryFee.toFixed(2).replace('.', ',')}`}
*Total:* R$ ${total.toFixed(2).replace('.', ',')}

*Pagamento:* ${paymentLabels[paymentMethod]}
${orderNotes ? `\n*Observações:*\n${orderNotes}` : ''}`;

    return encodeURIComponent(message);
  };

  const handleSubmit = () => {
    setErrors({});
    
    const result = checkoutSchema.safeParse({ name, phone, address });
    
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.errors.forEach((err) => {
        if (err.path[0]) {
          fieldErrors[err.path[0] as string] = err.message;
        }
      });
      setErrors(fieldErrors);
      return;
    }

    const message = generateWhatsAppMessage();
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;
    
    window.open(whatsappUrl, '_blank');
    
    toast.success('Pedido enviado! Aguarde a confirmação no WhatsApp.');
    clearCart();
    onClose();
    
    // Reset form
    setName('');
    setPhone('');
    setAddress('');
    setPaymentMethod('pix');
    setOrderNotes('');
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl">
            Finalizar Pedido
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Customer Info */}
          <div className="space-y-4">
            <h3 className="font-display text-lg font-semibold">Seus Dados</h3>
            
            <div className="space-y-2">
              <Label htmlFor="name">Nome</Label>
              <Input 
                id="name"
                placeholder="Seu nome completo"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={errors.name ? 'border-destructive' : ''}
              />
              {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="phone">Telefone</Label>
              <Input 
                id="phone"
                placeholder="(11) 99999-9999"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className={errors.phone ? 'border-destructive' : ''}
              />
              {errors.phone && <p className="text-xs text-destructive">{errors.phone}</p>}
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="address">Endereço completo</Label>
              <Textarea 
                id="address"
                placeholder="Rua, número, bairro, complemento..."
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className={errors.address ? 'border-destructive' : ''}
              />
              {errors.address && <p className="text-xs text-destructive">{errors.address}</p>}
            </div>
          </div>

          {/* Payment Method */}
          <div className="space-y-4">
            <h3 className="font-display text-lg font-semibold">Forma de Pagamento</h3>
            
            <RadioGroup 
              value={paymentMethod} 
              onValueChange={(value) => setPaymentMethod(value as typeof paymentMethod)}
            >
              <div className="flex items-center space-x-3 rounded-lg border border-border p-3 hover:bg-muted/50">
                <RadioGroupItem value="pix" id="pix" />
                <Label htmlFor="pix" className="flex cursor-pointer items-center gap-2">
                  <QrCode className="h-5 w-5 text-accent" />
                  Pix
                </Label>
              </div>
              
              <div className="flex items-center space-x-3 rounded-lg border border-border p-3 hover:bg-muted/50">
                <RadioGroupItem value="dinheiro" id="dinheiro" />
                <Label htmlFor="dinheiro" className="flex cursor-pointer items-center gap-2">
                  <Banknote className="h-5 w-5 text-accent" />
                  Dinheiro
                </Label>
              </div>
              
              <div className="flex items-center space-x-3 rounded-lg border border-border p-3 hover:bg-muted/50">
                <RadioGroupItem value="cartao" id="cartao" />
                <Label htmlFor="cartao" className="flex cursor-pointer items-center gap-2">
                  <CreditCard className="h-5 w-5 text-accent" />
                  Cartão (na entrega)
                </Label>
              </div>
            </RadioGroup>
          </div>

          {/* Order Notes */}
          <div className="space-y-2">
            <Label htmlFor="orderNotes">Observações do pedido (opcional)</Label>
            <Textarea 
              id="orderNotes"
              placeholder="Troco para quanto? Alguma informação adicional?"
              value={orderNotes}
              onChange={(e) => setOrderNotes(e.target.value)}
            />
          </div>

          {/* Order Summary */}
          <div className="rounded-xl bg-muted p-4">
            <h3 className="mb-3 font-display font-semibold">Resumo do Pedido</h3>
            <div className="space-y-1 text-sm">
              {items.map((item) => (
                <div key={item.id} className="flex justify-between">
                  <span className="text-muted-foreground">
                    {item.quantity}x {item.pizza?.name || item.drink?.name}
                  </span>
                  <span>R$ {item.totalPrice.toFixed(2).replace('.', ',')}</span>
                </div>
              ))}
            </div>
            <div className="mt-3 border-t border-border pt-3">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Entrega</span>
                <span className={subtotal >= 50 ? 'text-accent font-medium' : ''}>
                  {subtotal >= 50 ? 'GRÁTIS' : `R$ ${deliveryFee.toFixed(2).replace('.', ',')}`}
                </span>
              </div>
              <div className="mt-2 flex justify-between">
                <span className="font-semibold">Total</span>
                <span className="font-display text-xl font-bold text-primary">
                  R$ {total.toFixed(2).replace('.', ',')}
                </span>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <Button variant="outline" onClick={onClose} className="flex-1">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Voltar
            </Button>
            <Button 
              variant="whatsapp" 
              onClick={handleSubmit} 
              className="flex-1"
              disabled={items.length === 0}
            >
              <MessageCircle className="mr-2 h-5 w-5" />
              Enviar via WhatsApp
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CheckoutModal;
