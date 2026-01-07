import { useState, useRef } from 'react';
import HeroSection from '@/components/HeroSection';
import MenuSection from '@/components/MenuSection';
import CartDrawer from '@/components/CartDrawer';
import CheckoutModal from '@/components/CheckoutModal';
import { Button } from '@/components/ui/button';
import { Settings } from 'lucide-react';
import { Link } from 'react-router-dom';

const Index = () => {
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const scrollToMenu = () => {
    menuRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Admin Link */}
      <Link to="/admin" className="fixed left-4 top-4 z-50">
        <Button variant="outline" size="icon" className="bg-background/80 backdrop-blur-sm">
          <Settings className="h-4 w-4" />
        </Button>
      </Link>

      {/* Hero */}
      <HeroSection onOrderClick={scrollToMenu} />
      
      {/* Menu */}
      <div ref={menuRef}>
        <MenuSection />
      </div>
      
      {/* Promo Section */}
      <section className="bg-muted py-16">
        <div className="container text-center">
          <div className="mx-auto max-w-2xl">
            <h2 className="mb-4 font-display text-3xl font-bold text-foreground">
              🎉 Promoção da Semana
            </h2>
            <div className="rounded-2xl pizza-gradient p-8 text-primary-foreground">
              <p className="mb-2 text-lg font-medium opacity-90">Combo Família</p>
              <p className="mb-4 font-display text-4xl font-bold">
                Pizza G + Refri 2L
              </p>
              <div className="flex items-center justify-center gap-4">
                <span className="text-lg line-through opacity-70">R$ 62,80</span>
                <span className="rounded-full bg-secondary px-4 py-2 font-display text-2xl font-bold text-secondary-foreground">
                  R$ 54,90
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card py-8">
        <div className="container text-center">
          <p className="mb-2 font-display text-2xl">🍕 Pizzaria</p>
          <p className="text-sm text-muted-foreground">
            
          </p>
          <p className="mt-2 text-xs text-muted-foreground">
            © 2025 Pizzaria. Todos os direitos reservados.
          </p>
        </div>
      </footer>

      {/* Cart Drawer */}
      <CartDrawer onCheckout={() => setIsCheckoutOpen(true)} />
      
      {/* Checkout Modal */}
      <CheckoutModal 
        isOpen={isCheckoutOpen} 
        onClose={() => setIsCheckoutOpen(false)} 
      />
    </div>
  );
};

export default Index;
