// src/utils/portfolioImages.ts
export const getPortfolioImagePath = (id: string, slug: string): string => {
  const imageMap: Record<string, string> = {
    '1': '/portfolio/e-commerce.jpg',
    '2': '/portfolio/pentest.jpg',
    '3': '/portfolio/infrastructure.jpg',
    '4': '/portfolio/tickets.jpg',
  };
  
  return imageMap[id] || `/portfolio/${slug}.jpg`;
};