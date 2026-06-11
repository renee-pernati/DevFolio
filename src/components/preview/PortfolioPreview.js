import React from 'react';
import ModernDark from '../themes/ModernDark';
import Glassmorphism from '../themes/Glassmorphism';
import MinimalWhite from '../themes/MinimalWhite';
import GradientPortfolio from '../themes/GradientPortfolio';
import CreativeDesigner from '../themes/CreativeDesigner';

export default function PortfolioPreview({ portfolio, scale = 1, fullPage = false }) {
  if (!portfolio) return null;

  const themeMap = {
    'modern-dark': ModernDark,
    'glassmorphism': Glassmorphism,
    'minimal-white': MinimalWhite,
    'gradient': GradientPortfolio,
    'creative': CreativeDesigner,
  };

  const ThemeComponent = themeMap[portfolio.theme] || ModernDark;

  if (fullPage) {
    return <ThemeComponent portfolio={portfolio} />;
  }

  return (
    <div style={{
      width: `${100 / scale}%`,
      transform: `scale(${scale})`,
      transformOrigin: 'top left',
      minHeight: `${100 / scale}%`,
    }}>
      <ThemeComponent portfolio={portfolio} />
    </div>
  );
}
