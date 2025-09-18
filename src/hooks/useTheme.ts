import { useMemo } from 'react';
import { useColorScheme } from 'react-native';
import { COLORS, SPACING, TYPOGRAPHY, BORDER_RADIUS, SHADOWS, COMPONENT_SIZES } from '@/constants/design-system';
import { useAppStore } from '@/store/appStore';

export function useTheme() {
  const systemColorScheme = useColorScheme();
  const { theme, organization } = useAppStore();

  const effectiveTheme = theme === 'auto' ? systemColorScheme : theme;
  const isDark = effectiveTheme === 'dark';

  const colors = useMemo(() => {
    if (isDark) {
      return {
        // Dark theme colors
        background: COLORS.neutral[900],
        surface: COLORS.neutral[800],
        surfaceVariant: COLORS.neutral[700],
        onBackground: COLORS.neutral[50],
        onSurface: COLORS.neutral[100],
        onSurfaceVariant: COLORS.neutral[300],
        primary: organization?.branding.primaryColor || COLORS.primary[500],
        secondary: organization?.branding.secondaryColor || COLORS.primary[300],
        error: COLORS.error[500],
        warning: COLORS.warning[500],
        success: COLORS.success[500],
        info: COLORS.primary[500],
        border: COLORS.neutral[700],
        divider: COLORS.neutral[800],
        ...COLORS,
      };
    }

    return {
      // Light theme colors
      background: COLORS.neutral[50],
      surface: COLORS.neutral[50],
      surfaceVariant: COLORS.neutral[100],
      onBackground: COLORS.neutral[900],
      onSurface: COLORS.neutral[900],
      onSurfaceVariant: COLORS.neutral[600],
      primary: organization?.branding.primaryColor || COLORS.primary[500],
      secondary: organization?.branding.secondaryColor || COLORS.primary[300],
      error: COLORS.error[500],
      warning: COLORS.warning[500],
      success: COLORS.success[500],
      info: COLORS.primary[500],
      border: COLORS.neutral[200],
      divider: COLORS.neutral[100],
      ...COLORS,
    };
  }, [isDark, organization?.branding]);

  const spacing = useMemo(() => SPACING, []);
  const typography = useMemo(() => TYPOGRAPHY, []);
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

