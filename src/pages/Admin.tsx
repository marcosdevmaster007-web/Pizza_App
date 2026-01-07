import { useState } from 'react';
import { useAdminStore } from '@/store/cartStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, Save, Settings, Phone, DollarSign, Clock, Power } from 'lucide-react';
import { toast } from 'sonner';
import { Link } from 'react-router-dom';

const AdminPage = () => {
  const { 
    whatsappNumber, 
    deliveryFee, 
    isOpen, 
    openingHours,
    setWhatsappNumber,
    setDeliveryFee,
    setIsOpen,
    setOpeningHours
  } = useAdminStore();

  const [localWhatsapp, setLocalWhatsapp] = useState(whatsappNumber);
  const [localFee, setLocalFee] = useState(deliveryFee.toString());
  const [localHours, setLocalHours] = useState(openingHours);

  const handleSave = () => {
    setWhatsappNumber(localWhatsapp);
    setDeliveryFee(parseFloat(localFee) || 0);
    setOpeningHours(localHours);
    toast.success('Configurações salvas com sucesso!');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <div className="flex items-center gap-2">
              <Settings className="h-5 w-5 text-primary" />
              <h1 className="font-display text-xl font-bold">Painel Admin</h1>
            </div>
          </div>
          <Button onClick={handleSave}>
            <Save className="mr-2 h-4 w-4" />
            Salvar
          </Button>
        </div>
      </header>

      {/* Content */}
      <main className="container py-8">
        <div className="mx-auto max-w-2xl space-y-6">
          {/* Store Status */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-display">
                <Power className="h-5 w-5" />
                Status da Loja
              </CardTitle>
              <CardDescription>
                Controle se a pizzaria está aceitando pedidos
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Loja {isOpen ? 'Aberta' : 'Fechada'}</p>
                  <p className="text-sm text-muted-foreground">
                    {isOpen ? 'Aceitando pedidos normalmente' : 'Pedidos desativados'}
                  </p>
                </div>
                <Switch 
                  checked={isOpen} 
                  onCheckedChange={setIsOpen}
                  className="data-[state=checked]:bg-accent"
                />
              </div>
            </CardContent>
          </Card>

          {/* WhatsApp Config */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-display">
                <Phone className="h-5 w-5" />
                WhatsApp
              </CardTitle>
              <CardDescription>
                Número para receber os pedidos
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="whatsapp">Número do WhatsApp (com código do país)</Label>
                <Input 
                  id="whatsapp"
                  placeholder="5511999999999"
                  value={localWhatsapp}
                  onChange={(e) => setLocalWhatsapp(e.target.value)}
                />
                <p className="text-xs text-muted-foreground">
                  Formato: código do país + DDD + número (sem espaços ou símbolos)
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Delivery Fee */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-display">
                <DollarSign className="h-5 w-5" />
                Taxa de Entrega
              </CardTitle>
              <CardDescription>
                Valor cobrado pela entrega (grátis acima de R$ 50)
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="fee">Valor da taxa (R$)</Label>
                <Input 
                  id="fee"
                  type="number"
                  step="0.01"
                  min="0"
                  placeholder="5.00"
                  value={localFee}
                  onChange={(e) => setLocalFee(e.target.value)}
                />
              </div>
            </CardContent>
          </Card>

          {/* Opening Hours */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-display">
                <Clock className="h-5 w-5" />
                Horário de Funcionamento
              </CardTitle>
              <CardDescription>
                Horário exibido para os clientes
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="hours">Horário</Label>
                <Input 
                  id="hours"
                  placeholder="18:00 - 23:00"
                  value={localHours}
                  onChange={(e) => setLocalHours(e.target.value)}
                />
              </div>
            </CardContent>
          </Card>

          {/* Promo Banner */}
          <Card className="overflow-hidden pizza-gradient">
            <CardContent className="p-6 text-primary-foreground">
              <h3 className="mb-2 font-display text-xl font-bold">
                🎉 Dica Pro
              </h3>
              <p className="text-sm opacity-90">
                Os pedidos chegam diretamente no seu WhatsApp! Você pode responder, 
                confirmar e acompanhar tudo por lá.
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default AdminPage;
