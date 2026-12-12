import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { TrustStrip } from './components/TrustStrip';
import { CatalogSection } from './components/CatalogSection';
import { AtelierSection } from './components/AtelierSection';
import { SizeCalculatorSection } from './components/SizeCalculatorSection';
import { BlogSection } from './components/BlogSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { ProductQuickViewModal } from './components/ProductQuickViewModal';
import { FloatingAtelierWidget } from './components/FloatingAtelierWidget';
import { MyAccountModal } from './components/MyAccountModal';
import { FabricSwatchModal } from './components/FabricSwatchModal';
import { AtelierAdminPage } from './components/AtelierAdminPage';
import { useStore } from './context/StoreContext';
import {
  ArticleModal,
  ModistaModal,
  PolicyModal,
} from './components/EditorialModals';
import {
  type AtelierGarmentType,
  type BlogArticle,
  type CartItem,
  type GarmentCategory,
  type GarmentSize,
  type Product,
} from './data/catalog';

const CART_STORAGE_KEY = 'fashion_gaesit_cart_v1';

export default function App() {
  const { pushToast } = useStore();

  const [selectedCategory, setSelectedCategory] =
    useState<GarmentCategory>('Todas');
  const [selectedSize, setSelectedSize] = useState<'ALL' | GarmentSize>('ALL');
  const [atelierPreselectedType, setAtelierPreselectedType] =
    useState<AtelierGarmentType>('Blusa Envolvente');
  const [atelierPreselectedTextile, setAtelierPreselectedTextile] = useState<string | null>(null);
  const [prefilledMeasurements, setPrefilledMeasurements] = useState<{
    bust: number;
    waist: number;
    hip: number;
  } | null>(null);

  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(CART_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignorar si el almacenamiento local está bloqueado
    }
  }, [cartItems]);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isFabricModalOpen, setIsFabricModalOpen] = useState(false);
  const [isAdminRoute, setIsAdminRoute] = useState<boolean>(() => window.location.hash === '#/admin-taller');
  const [accountModalState, setAccountModalState] = useState<{
    isOpen: boolean;
    tab: 'orders' | 'profile';
  }>({ isOpen: false, tab: 'orders' });

  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const [activeArticle, setActiveArticle] = useState<BlogArticle | null>(null);
  const [isModistaOpen, setIsModistaOpen] = useState(false);
  const [policyTopic, setPolicyTopic] = useState<'reajustes' | 'envios' | null>(
    null
  );

  useEffect(() => {
    const handleHashChange = () => {
      setIsAdminRoute(window.location.hash === '#/admin-taller');
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && (e.key === 'A' || e.key === 'a')) {
        e.preventDefault();
        window.open('#/admin-taller', '_blank', 'noopener,noreferrer');
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleAddToCart = (product: Product, chosenSize: GarmentSize) => {
    const lineId = `${product.id}-${chosenSize}`;
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === lineId);
      if (existing) {
        return prev.map((item) =>
          item.id === lineId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [
        ...prev,
        {
          id: lineId,
          name: product.name,
          price: product.price,
          quantity: 1,
          sizeLabel: chosenSize,
          image: product.image,
          isBespoke: false,
        },
      ];
    });
    pushToast({
      title: 'Agregado a tu bolsa',
      description: `${product.name} — Talla ${chosenSize}`,
      variant: 'success',
    });
  };

  const handleAddBespokeToCart = (item: CartItem) => {
    setCartItems((prev) => [...prev, item]);
    setIsCartOpen(true);
    pushToast({
      title: 'Diseño a medida añadido',
      description: item.name,
      variant: 'success',
    });
  };

  const handleCustomizeProduct = (product: Product) => {
    setAtelierPreselectedType(product.atelierType);
    scrollToSection('atelier');
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleApplySizeFromCalculator = (
    size: GarmentSize,
    measurements: { bust: number; waist: number; hip: number }
  ) => {
    setSelectedSize(size);
    setSelectedCategory('Todas');
    setPrefilledMeasurements(measurements);
    scrollToSection('catalogo');
  };

  const handleBookCustomFromCalculator = (measurements: {
    bust: number;
    waist: number;
    hip: number;
  }) => {
    setPrefilledMeasurements(measurements);
    scrollToSection('atelier');
  };

  if (isAdminRoute) {
    return <AtelierAdminPage />;
  }

  const totalCartCount = cartItems.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-hidden flex flex-col bg-[#FFF8F4] text-[#292329]">
      <Navbar
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenAccount={(tab = 'orders') =>
          setAccountModalState({ isOpen: true, tab })
        }
        onNavigateAtelier={() => scrollToSection('atelier')}
      />

      <main className="flex-1">
        <HeroSection
          onExploreCatalog={() => scrollToSection('catalogo')}
          onQuoteAtelier={() => scrollToSection('atelier')}
        />

        <TrustStrip />

        <CatalogSection
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          selectedSize={selectedSize}
          onSelectSize={setSelectedSize}
          onAddToCart={handleAddToCart}
          onCustomizeProduct={handleCustomizeProduct}
          onQuickView={setQuickViewProduct}
          onOpenFabricSwatches={() => setIsFabricModalOpen(true)}
        />

        <AtelierSection
          preselectedType={atelierPreselectedType}
          preselectedTextile={atelierPreselectedTextile}
          prefilledMeasurements={prefilledMeasurements}
          onAddBespokeToCart={handleAddBespokeToCart}
        />

        <SizeCalculatorSection
          onApplySizeFilter={handleApplySizeFromCalculator}
          onBookCustomMeasurements={handleBookCustomFromCalculator}
        />

        <BlogSection onSelectArticle={setActiveArticle} />

        <TestimonialsSection />
      </main>

      <Footer
        onSelectCategory={setSelectedCategory}
        onOpenPolicyModal={setPolicyTopic}
        onOpenModistaModal={() => setIsModistaOpen(true)}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCartItems([])}
      />

      <MyAccountModal
        isOpen={accountModalState.isOpen}
        initialTab={accountModalState.tab}
        onClose={() =>
          setAccountModalState((prev) => ({ ...prev, isOpen: false }))
        }
        onApplyMeasurementsToCatalog={handleApplySizeFromCalculator}
        onApplyMeasurementsToAtelier={handleBookCustomFromCalculator}
      />

      <ProductQuickViewModal
        product={quickViewProduct}
        initialSize={selectedSize === 'ALL' ? 'L' : selectedSize}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
        onCustomize={handleCustomizeProduct}
      />

      <ArticleModal
        article={activeArticle}
        onClose={() => setActiveArticle(null)}
      />

      <ModistaModal
        isOpen={isModistaOpen}
        onClose={() => setIsModistaOpen(false)}
      />

      <PolicyModal
        topic={policyTopic}
        onClose={() => setPolicyTopic(null)}
      />

      <FabricSwatchModal
        isOpen={isFabricModalOpen}
        onClose={() => setIsFabricModalOpen(false)}
        onSelectTextileForAtelier={(textileName) => {
          setAtelierPreselectedTextile(textileName);
          scrollToSection('atelier');
        }}
      />

      <FloatingAtelierWidget
        onOpenCalculator={() => scrollToSection('calculadora')}
        onOpenAtelier={() => scrollToSection('atelier')}
        onOpenModista={() => setIsModistaOpen(true)}
      />
    </div>
  );
}