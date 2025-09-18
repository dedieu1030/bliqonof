import { useMemo } from 'react';
import { useColorScheme } from 'react-native';
import { SPACING, BORDER_RADIUS, SHADOWS, COMPONENT_SIZES } from '@/constants/design-system';
import { useBranding } from './useBranding';

export function useTheme() {
  const systemColorScheme = useColorScheme();
  const { config, colors: brandColors, typography: brandTypography } = useBranding();

  const effectiveTheme = config.theme === 'auto' ? systemColorScheme : config.theme;
  const isDark = effectiveTheme === 'dark';

  const colors = useMemo(() => {
    return {
      // Couleurs de branding
      ...brandColors,
      
      // Couleurs d'interface
      background: brandColors.neutral[50],
      surface: brandColors.neutral[50],
      surfaceVariant: brandColors.neutral[100],
      onBackground: brandColors.neutral[900],
      onSurface: brandColors.neutral[900],
      onSurfaceVariant: brandColors.neutral[600],
      border: brandColors.neutral[200],
      divider: brandColors.neutral[100],
    };
  }, [brandColors, isDark]);

  const spacing = useMemo(() => SPACING, []);
  const typography = useMemo(() => brandTypography, [brandTypography]);
  const borderRadius = useMemo(() => BORDER_RADIUS, []);
  const shadows = useMemo(() => SHADOWS, []);
  const componentSizes = useMemo(() => COMPONENT_SIZES, []);

  return {
    colors,
    spacing,
    typography,
    borderRadius,
    shadows,
    componentSizes,
    isDark,
    theme: effectiveTheme,
  };
}

