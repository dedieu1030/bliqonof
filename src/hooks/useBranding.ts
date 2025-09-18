import { useMemo } from 'react';
import { useBrandStore, FontFamily } from '@/store/brandStore';
import { getFontConfig } from './useFonts';

// Hook pour gérer le branding complet
export const useBranding = () => {
  const { config, setFontFamily, setPrimaryColor, setSecondaryColor, setTheme, resetBranding } = useBrandStore();

  // Génération des variantes de couleurs
  const colorVariants = useMemo(() => {
    const generateColorVariants = (baseColor: string) => {
      // Conversion hex vers RGB
      const hexToRgb = (hex: string) => {
        const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return result ? {
          r: parseInt(result[1], 16),
          g: parseInt(result[2], 16),
          b: parseInt(result[3], 16)
        } : null;
      };

      // Conversion RGB vers hex
      const rgbToHex = (r: number, g: number, b: number) => {
        return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
      };

      // Ajustement de la luminosité
      const adjustBrightness = (color: { r: number; g: number; b: number }, factor: number) => {
        return {
          r: Math.max(0, Math.min(255, Math.round(color.r + (255 - color.r) * factor))),
          g: Math.max(0, Math.min(255, Math.round(color.g + (255 - color.g) * factor))),
          b: Math.max(0, Math.min(255, Math.round(color.b + (255 - color.b) * factor)))
        };
      };

      const rgb = hexToRgb(baseColor);
      if (!rgb) return {};

      return {
        50: rgbToHex(
          Math.max(0, Math.min(255, Math.round(rgb.r + (255 - rgb.r) * 0.95))),
          Math.max(0, Math.min(255, Math.round(rgb.g + (255 - rgb.g) * 0.95))),
          Math.max(0, Math.min(255, Math.round(rgb.b + (255 - rgb.b) * 0.95)))
        ),
        100: rgbToHex(
          Math.max(0, Math.min(255, Math.round(rgb.r + (255 - rgb.r) * 0.9))),
          Math.max(0, Math.min(255, Math.round(rgb.g + (255 - rgb.g) * 0.9))),
          Math.max(0, Math.min(255, Math.round(rgb.b + (255 - rgb.b) * 0.9)))
        ),
        200: rgbToHex(
          Math.max(0, Math.min(255, Math.round(rgb.r + (255 - rgb.r) * 0.8))),
          Math.max(0, Math.min(255, Math.round(rgb.g + (255 - rgb.g) * 0.8))),
          Math.max(0, Math.min(255, Math.round(rgb.b + (255 - rgb.b) * 0.8)))
        ),
        300: rgbToHex(
          Math.max(0, Math.min(255, Math.round(rgb.r + (255 - rgb.r) * 0.6))),
          Math.max(0, Math.min(255, Math.round(rgb.g + (255 - rgb.g) * 0.6))),
          Math.max(0, Math.min(255, Math.round(rgb.b + (255 - rgb.b) * 0.6)))
        ),
        400: rgbToHex(
          Math.max(0, Math.min(255, Math.round(rgb.r + (255 - rgb.r) * 0.4))),
          Math.max(0, Math.min(255, Math.round(rgb.g + (255 - rgb.g) * 0.4))),
          Math.max(0, Math.min(255, Math.round(rgb.b + (255 - rgb.b) * 0.4)))
        ),
        500: baseColor,
        600: rgbToHex(
          Math.max(0, Math.min(255, Math.round(rgb.r * 0.8))),
          Math.max(0, Math.min(255, Math.round(rgb.g * 0.8))),
          Math.max(0, Math.min(255, Math.round(rgb.b * 0.8)))
        ),
        700: rgbToHex(
          Math.max(0, Math.min(255, Math.round(rgb.r * 0.6))),
          Math.max(0, Math.min(255, Math.round(rgb.g * 0.6))),
          Math.max(0, Math.min(255, Math.round(rgb.b * 0.6)))
        ),
        800: rgbToHex(
          Math.max(0, Math.min(255, Math.round(rgb.r * 0.4))),
          Math.max(0, Math.min(255, Math.round(rgb.g * 0.4))),
          Math.max(0, Math.min(255, Math.round(rgb.b * 0.4)))
        ),
        900: rgbToHex(
          Math.max(0, Math.min(255, Math.round(rgb.r * 0.2))),
          Math.max(0, Math.min(255, Math.round(rgb.g * 0.2))),
          Math.max(0, Math.min(255, Math.round(rgb.b * 0.2)))
        ),
      };
    };

    return {
      primary: generateColorVariants(config.primaryColor),
      secondary: generateColorVariants(config.secondaryColor),
    };
  }, [config.primaryColor, config.secondaryColor]);

  // Configuration de typographie
  const typography = useMemo(() => {
    const getFontStyle = (weight: 'regular' | 'medium' | 'semiBold' | 'bold' = 'regular') => {
      return getFontConfig(config.fontFamily, weight);
    };

    return {
      // Headlines
      headline: {
        '2xl': {
          ...getFontStyle('bold'),
          fontSize: 28,
          lineHeight: 36,
        },
        xl: {
          ...getFontStyle('bold'),
          fontSize: 24,
          lineHeight: 32,
        },
        lg: {
          ...getFontStyle('semiBold'),
          fontSize: 20,
          lineHeight: 28,
        },
        base: {
          ...getFontStyle('semiBold'),
          fontSize: 18,
          lineHeight: 24,
        },
      },
      // Body
      body: {
        lg: {
          ...getFontStyle('medium'),
          fontSize: 16,
          lineHeight: 24,
        },
        base: {
          ...getFontStyle('regular'),
          fontSize: 14,
          lineHeight: 20,
        },
        sm: {
          ...getFontStyle('regular'),
          fontSize: 12,
          lineHeight: 16,
        },
      },
      // Labels
      label: {
        base: {
          ...getFontStyle('medium'),
          fontSize: 12,
          lineHeight: 16,
        },
        sm: {
          ...getFontStyle('medium'),
          fontSize: 10,
          lineHeight: 14,
        },
      },
    };
  }, [config.fontFamily]);

  // Couleurs du thème
  const themeColors = useMemo(() => {
    const isDark = config.theme === 'dark' || 
      (config.theme === 'auto' && false); // TODO: Détecter le thème système

    return {
      // Couleurs de base
      primary: colorVariants.primary,
      secondary: colorVariants.secondary,
      
      // Couleurs neutres
      neutral: {
        50: isDark ? '#000000' : '#F9FAFB',
        100: isDark ? '#0A0A0A' : '#F3F4F6',
        200: isDark ? '#1A1A1A' : '#E5E7EB',
        300: isDark ? '#2A2A2A' : '#D1D5DB',
        400: isDark ? '#3A3A3A' : '#9CA3AF',
        500: isDark ? '#4A4A4A' : '#6B7280',
        600: isDark ? '#5A5A5A' : '#4B5563',
        700: isDark ? '#6A6A6A' : '#374151',
        800: isDark ? '#7A7A7A' : '#1F2937',
        900: isDark ? '#8A8A8A' : '#111827',
      },
      
      // Couleurs d'état
      success: {
        50: isDark ? '#064E3B' : '#ECFDF5',
        100: isDark ? '#065F46' : '#D1FAE5',
        200: isDark ? '#047857' : '#A7F3D0',
        300: isDark ? '#059669' : '#6EE7B7',
        400: isDark ? '#10B981' : '#34D399',
        500: isDark ? '#34D399' : '#10B981',
        600: isDark ? '#6EE7B7' : '#059669',
        700: isDark ? '#A7F3D0' : '#047857',
        800: isDark ? '#D1FAE5' : '#065F46',
        900: isDark ? '#ECFDF5' : '#064E3B',
      },
      
      warning: {
        50: isDark ? '#451A03' : '#FFFBEB',
        100: isDark ? '#78350F' : '#FEF3C7',
        200: isDark ? '#92400E' : '#FDE68A',
        300: isDark ? '#B45309' : '#FCD34D',
        400: isDark ? '#D97706' : '#FBBF24',
        500: isDark ? '#FBBF24' : '#F59E0B',
        600: isDark ? '#FCD34D' : '#D97706',
        700: isDark ? '#FDE68A' : '#B45309',
        800: isDark ? '#FEF3C7' : '#92400E',
        900: isDark ? '#FFFBEB' : '#78350F',
      },
      
      error: {
        50: isDark ? '#450A0A' : '#FEF2F2',
        100: isDark ? '#7F1D1D' : '#FEE2E2',
        200: isDark ? '#991B1B' : '#FECACA',
        300: isDark ? '#B91C1C' : '#FCA5A5',
        400: isDark ? '#DC2626' : '#F87171',
        500: isDark ? '#F87171' : '#EF4444',
        600: isDark ? '#FCA5A5' : '#DC2626',
        700: isDark ? '#FECACA' : '#B91C1C',
        800: isDark ? '#FEE2E2' : '#991B1B',
        900: isDark ? '#FEF2F2' : '#7F1D1D',
      },
    };
  }, [config.theme, colorVariants]);

  return {
    // Configuration
    config,
    
    // Couleurs
    colors: themeColors,
    
    // Typographie
    typography,
    
    // Actions
    setFontFamily,
    setPrimaryColor,
    setSecondaryColor,
    setTheme,
    resetBranding,
    
    // Utilitaires
    getFontStyle: (weight: 'regular' | 'medium' | 'semiBold' | 'bold' = 'regular') => 
      getFontConfig(config.fontFamily, weight),
  };
};
