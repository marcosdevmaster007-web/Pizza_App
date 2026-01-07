import { useState } from 'react';
import { pizzas, Pizza } from '@/data/menuData';
import PizzaCard from './PizzaCard';
import PizzaCustomizationModal from './PizzaCustomizationModal';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const MenuSection = () => {
  const [selectedPizza, setSelectedPizza] = useState<Pizza | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAddToCart = (pizza: Pizza) => {
    setSelectedPizza(pizza);
    setIsModalOpen(true);
  };

  const tradicional = pizzas.filter(p => p.category === 'tradicional');
  const especial = pizzas.filter(p => p.category === 'especial');

  return (
    <section id="cardapio" className="py-16">
      <div className="container">
        {/* Section Header */}
        <div className="mb-10 text-center">
          <h2 className="mb-2 font-display text-4xl font-bold text-foreground">
            Nosso <span className="text-gradient-pizza">Cardápio</span>
          </h2>
          <p className="text-muted-foreground">
            Escolha entre nossas deliciosas opções de pizza
          </p>
        </div>

        {/* Category Tabs */}
        <Tabs defaultValue="todas" className="w-full">
          <TabsList className="mx-auto mb-8 grid w-full max-w-md grid-cols-3 bg-muted">
            <TabsTrigger value="todas" className="font-display">
              🍕 Todas
            </TabsTrigger>
            <TabsTrigger value="tradicional" className="font-display">
              Tradicionais
            </TabsTrigger>
            <TabsTrigger value="especial" className="font-display">
              ⭐ Especiais
            </TabsTrigger>
          </TabsList>

          <TabsContent value="todas">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {pizzas.map((pizza) => (
                <PizzaCard 
                  key={pizza.id} 
                  pizza={pizza} 
                  onAddToCart={handleAddToCart}
                />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="tradicional">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {tradicional.map((pizza) => (
                <PizzaCard 
                  key={pizza.id} 
                  pizza={pizza} 
                  onAddToCart={handleAddToCart}
                />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="especial">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {especial.map((pizza) => (
                <PizzaCard 
                  key={pizza.id} 
                  pizza={pizza} 
                  onAddToCart={handleAddToCart}
                />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Customization Modal */}
      <PizzaCustomizationModal 
        pizza={selectedPizza}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </section>
  );
};

export default MenuSection;
