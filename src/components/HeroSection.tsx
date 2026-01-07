import heroPizza from '@/assets/hero-pizza.jpg';
import { Button } from '@/components/ui/button';
import { ShoppingCart, Clock, MapPin } from 'lucide-react';
import { useAdminStore } from '@/store/cartStore';

interface HeroSectionProps {
  onOrderClick: () => void;
}

const HeroSection = ({ onOrderClick }: HeroSectionProps) => {
  const { isOpen, openingHours } = useAdminStore();

  return (
    <section className="relative h-[70vh] min-h-[500px] overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroPizza})` }}
      />
      
      {/* Overlay */}
      <div className="hero-overlay absolute inset-0" />
      
      {/* Content */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center">
        {/* Status Badge */}
        <div className={`mb-6 flex items-center gap-2 rounded-full px-4 py-2 ${isOpen ? 'bg-accent' : 'bg-destructive'}`}>
          <span className={`h-2 w-2 rounded-full ${isOpen ? 'bg-accent-foreground animate-pulse-soft' : 'bg-destructive-foreground'}`} />
          <span className="text-sm font-medium text-primary-foreground">
            {isOpen ? 'Aberto agora' : 'Fechado'}
          </span>
        </div>

        {/* Logo/Title */}
        <h1 className="mb-4 font-display text-5xl font-bold text-primary-foreground drop-shadow-lg md:text-7xl">
          🍕 Pizza<span className="text-secondary">ria</span>
        </h1>
        
        <p className="mb-8 max-w-md text-lg text-primary-foreground/90">
          A melhor pizza da cidade, feita com ingredientes frescos e muito amor
        </p>

        {/* Info Badges */}
        <div className="mb-8 flex flex-wrap justify-center gap-4">
          <div className="flex items-center gap-2 rounded-full bg-background/20 px-4 py-2 backdrop-blur-sm">
            <Clock className="h-4 w-4 text-secondary" />
            <span className="text-sm text-primary-foreground">{openingHours}</span>
          </div>
          <div className="flex items-center gap-2 rounded-full bg-background/20 px-4 py-2 backdrop-blur-sm">
            <MapPin className="h-4 w-4 text-secondary" />
            <span className="text-sm text-primary-foreground">Entrega Grátis +R$50</span>
          </div>
        </div>

        {/* CTA Button */}
        <Button 
          variant="hero" 
          size="xl" 
          onClick={onOrderClick}
          className="animate-bounce-in"
        >
          <ShoppingCart className="mr-2 h-5 w-5" />
          Pedir Agora
        </Button>
      </div>

      {/* Decorative Elements */}
      <div className="absolute -bottom-10 left-0 right-0 h-20 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default HeroSection;
