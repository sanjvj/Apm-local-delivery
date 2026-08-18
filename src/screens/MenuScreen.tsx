import { useState, type FC } from 'react';
import { Layout, Container, Hero, CategoryChips, SectionHeader, MenuItemCard, Toast, StickyCartBar } from '../components';
import { useMenu } from '../context/MenuContext';
import { CATEGORIES } from '../data/menuData';
import type { CategoryId } from '../types/menu';

export interface MenuScreenProps {
  onViewCart: () => void;
  onNavigateToAdmin?: () => void;
  onNavigateToTrack?: () => void;
}

export const MenuScreen: FC<MenuScreenProps> = ({
  onViewCart,
  onNavigateToAdmin,
  onNavigateToTrack,
}) => {
  const { menuItems } = useMenu();
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');

  const spotlightItem = menuItems.find((i) => i.isSpotlight) || menuItems[0];

  const filteredItems = activeCategory === 'all'
    ? menuItems
    : menuItems.filter((i) => i.category === activeCategory);

  return (
    <Layout className="pb-24">
      {/* Hero Section */}
      {spotlightItem && (
        <Hero
          spotlightItem={spotlightItem}
          onNavigateToAdmin={onNavigateToAdmin}
          onNavigateToTrack={onNavigateToTrack}
        />
      )}

      <div className="py-6 sm:py-8 flex flex-col gap-6 sm:gap-8">
        <Container className="flex flex-col gap-6">
          <SectionHeader
            title="Today's Special Spotlight"
            note="Signature authentic sweets handcrafted fresh daily in Madurai"
          />
        </Container>

        <Container className="flex flex-col gap-6">
          <SectionHeader
            title="The Menu"
            note="Authentic traditional sweets & savouries"
          />

          <CategoryChips
            categories={CATEGORIES}
            activeCategory={activeCategory}
            onSelectCategory={(catId) => setActiveCategory(catId)}
          />

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 min-[1440px]:grid-cols-5 gap-3.5 sm:gap-5">
            {filteredItems.map((item) => (
              <MenuItemCard key={item.id} item={item} />
            ))}
          </div>
        </Container>
      </div>

      <StickyCartBar onViewCart={onViewCart} />

      <Toast />
    </Layout>
  );
};
