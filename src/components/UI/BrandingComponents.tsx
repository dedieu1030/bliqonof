import React from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  ScrollView 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { useBranding, FontFamily } from '@/hooks/useBranding';

// ========================================
// 1. SÉLECTEUR DE POLICE
// ========================================

export const FontSelector: React.FC<{
  selectedFont: FontFamily;
  onFontChange: (font: FontFamily) => void;
}> = ({ selectedFont, onFontChange }) => {
  const { colors, spacing, typography } = useTheme();
  
  const fonts: { value: FontFamily; label: string; description: string }[] = [
    { value: 'Garet', label: 'Garet', description: 'Police par défaut' },
    { value: 'Sora', label: 'Sora', description: 'Moderne et lisible' },
    { value: 'Poppins', label: 'Poppins', description: 'Friendly et accessible' },
    { value: 'Codec Pro', label: 'Codec Pro', description: 'Technique et précise' },
    { value: 'DM Sans', label: 'DM Sans', description: 'Minimaliste et claire' },
  ];

  const fontStyles = StyleSheet.create({
    container: {
      marginBottom: spacing.lg,
    },
    title: {
      fontSize: typography.headline.lg.fontSize,
      fontWeight: typography.headline.lg.fontWeight,
      color: colors.neutral[900],
      marginBottom: spacing.md,
    },
    fontGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: spacing.sm,
    },
    fontOption: {
      backgroundColor: colors.neutral[50],
      borderRadius: 12,
      padding: spacing.md,
      borderWidth: 2,
      borderColor: colors.neutral[200],
      minWidth: '45%',
      flex: 1,
    },
    fontOptionSelected: {
      borderColor: colors.primary[500],
      backgroundColor: colors.primary[50],
    },
    fontLabel: {
      fontSize: typography.body.lg.fontSize,
      fontWeight: '600',
      color: colors.neutral[900],
      marginBottom: spacing.xs,
    },
    fontDescription: {
      fontSize: typography.label.base.fontSize,
      color: colors.neutral[600],
    },
  });

  return (
    <View style={fontStyles.container}>
      <Text style={fontStyles.title}>Police de l'application</Text>
      <View style={fontStyles.fontGrid}>
        {fonts.map((font) => (
          <TouchableOpacity
            key={font.value}
            style={[
              fontStyles.fontOption,
              selectedFont === font.value && fontStyles.fontOptionSelected,
            ]}
            onPress={() => onFontChange(font.value)}
          >
            <Text style={fontStyles.fontLabel}>{font.label}</Text>
            <Text style={fontStyles.fontDescription}>{font.description}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

// ========================================
// 2. SÉLECTEUR DE COULEURS
// ========================================

export const ColorSelector: React.FC<{
  title: string;
  selectedColor: string;
  onColorChange: (color: string) => void;
}> = ({ title, selectedColor, onColorChange }) => {
  const { colors, spacing, typography } = useTheme();
  
  const colorOptions = [
    '#000000', // Noir
    '#FFFFFF', // Blanc
    '#3B82F6', // Bleu
    '#8B5CF6', // Violet
    '#10B981', // Vert
    '#F59E0B', // Orange
    '#EF4444', // Rouge
    '#06B6D4', // Cyan
    '#84CC16', // Lime
    '#F97316', // Orange vif
    '#EC4899', // Rose
    '#6366F1', // Indigo
  ];

  const colorStyles = StyleSheet.create({
    container: {
      marginBottom: spacing.lg,
    },
    title: {
      fontSize: typography.headline.lg.fontSize,
      fontWeight: typography.headline.lg.fontWeight,
      color: colors.neutral[900],
      marginBottom: spacing.md,
    },
    colorGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: spacing.sm,
    },
    colorOption: {
      width: 50,
      height: 50,
      borderRadius: 25,
      borderWidth: 3,
      borderColor: colors.neutral[200],
      marginBottom: spacing.sm,
    },
    colorOptionSelected: {
      borderColor: colors.neutral[900],
      borderWidth: 4,
    },
    customColorContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.neutral[50],
      borderRadius: 12,
      padding: spacing.md,
      borderWidth: 1,
      borderColor: colors.neutral[200],
      marginTop: spacing.sm,
    },
    customColorPreview: {
      width: 30,
      height: 30,
      borderRadius: 15,
      borderWidth: 2,
      borderColor: colors.neutral[300],
      marginRight: spacing.sm,
    },
    customColorText: {
      fontSize: typography.body.base.fontSize,
      color: colors.neutral[700],
      flex: 1,
    },
  });

  return (
    <View style={colorStyles.container}>
      <Text style={colorStyles.title}>{title}</Text>
      <View style={colorStyles.colorGrid}>
        {colorOptions.map((color) => (
          <TouchableOpacity
            key={color}
            style={[
              colorStyles.colorOption,
              { backgroundColor: color },
              selectedColor === color && colorStyles.colorOptionSelected,
            ]}
            onPress={() => onColorChange(color)}
          />
        ))}
      </View>
      
      {/* Couleur personnalisée */}
      <View style={colorStyles.customColorContainer}>
        <View style={[colorStyles.customColorPreview, { backgroundColor: selectedColor }]} />
        <Text style={colorStyles.customColorText}>
          Couleur personnalisée: {selectedColor}
        </Text>
      </View>
    </View>
  );
};

// ========================================
// 3. SÉLECTEUR DE THÈME
// ========================================

export const ThemeSelector: React.FC<{
  selectedTheme: 'light' | 'dark' | 'auto';
  onThemeChange: (theme: 'light' | 'dark' | 'auto') => void;
}> = ({ selectedTheme, onThemeChange }) => {
  const { colors, spacing, typography } = useTheme();
  
  const themes = [
    { value: 'light', label: 'Clair', description: 'Toujours en mode clair', icon: 'sunny' },
    { value: 'dark', label: 'Sombre', description: 'Toujours en mode sombre', icon: 'moon' },
    { value: 'auto', label: 'Automatique', description: 'Suit les préférences système', icon: 'phone-portrait' },
  ];

  const themeStyles = StyleSheet.create({
    container: {
      marginBottom: spacing.lg,
    },
    title: {
      fontSize: typography.headline.lg.fontSize,
      fontWeight: typography.headline.lg.fontWeight,
      color: colors.neutral[900],
      marginBottom: spacing.md,
    },
    themeOptions: {
      gap: spacing.sm,
    },
    themeOption: {
      backgroundColor: colors.neutral[50],
      borderRadius: 12,
      padding: spacing.lg,
      borderWidth: 2,
      borderColor: colors.neutral[200],
      flexDirection: 'row',
      alignItems: 'center',
    },
    themeOptionSelected: {
      borderColor: colors.primary[500],
      backgroundColor: colors.primary[50],
    },
    themeIcon: {
      marginRight: spacing.md,
    },
    themeContent: {
      flex: 1,
    },
    themeLabel: {
      fontSize: typography.body.lg.fontSize,
      fontWeight: '600',
      color: colors.neutral[900],
      marginBottom: spacing.xs,
    },
    themeDescription: {
      fontSize: typography.label.base.fontSize,
      color: colors.neutral[600],
    },
  });

  return (
    <View style={themeStyles.container}>
      <Text style={themeStyles.title}>Thème de l'application</Text>
      <View style={themeStyles.themeOptions}>
        {themes.map((theme) => (
          <TouchableOpacity
            key={theme.value}
            style={[
              themeStyles.themeOption,
              selectedTheme === theme.value && themeStyles.themeOptionSelected,
            ]}
            onPress={() => onThemeChange(theme.value as 'light' | 'dark' | 'auto')}
          >
            <Ionicons 
              name={theme.icon as any} 
              size={24} 
              color={colors.neutral[700]} 
              style={themeStyles.themeIcon}
            />
            <View style={themeStyles.themeContent}>
              <Text style={themeStyles.themeLabel}>{theme.label}</Text>
              <Text style={themeStyles.themeDescription}>{theme.description}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

// ========================================
// 4. PRÉVISUALISATION DU BRANDING
// ========================================

export const BrandingPreview: React.FC = () => {
  const { colors, spacing, typography } = useTheme();
  const { config } = useBranding();

  const previewStyles = StyleSheet.create({
    container: {
      backgroundColor: colors.neutral[50],
      borderRadius: 12,
      padding: spacing.lg,
      borderWidth: 1,
      borderColor: colors.neutral[200],
      marginBottom: spacing.lg,
    },
    title: {
      fontSize: typography.headline.lg.fontSize,
      fontWeight: typography.headline.lg.fontWeight,
      color: colors.neutral[900],
      marginBottom: spacing.md,
    },
    previewCard: {
      backgroundColor: colors.primary[50],
      borderRadius: 8,
      padding: spacing.md,
      borderWidth: 1,
      borderColor: colors.primary[200],
      marginBottom: spacing.sm,
    },
    previewTitle: {
      fontSize: typography.headline.base.fontSize,
      fontWeight: typography.headline.base.fontWeight,
      color: colors.primary[800],
      marginBottom: spacing.xs,
    },
    previewText: {
      fontSize: typography.body.base.fontSize,
      color: colors.primary[700],
    },
    colorPreview: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: spacing.sm,
    },
    colorSwatch: {
      width: 20,
      height: 20,
      borderRadius: 10,
      marginRight: spacing.sm,
    },
    colorText: {
      fontSize: typography.label.base.fontSize,
      color: colors.neutral[600],
    },
  });

  return (
    <View style={previewStyles.container}>
      <Text style={previewStyles.title}>Aperçu du branding</Text>
      
      <View style={previewStyles.previewCard}>
        <Text style={previewStyles.previewTitle}>Exemple de titre</Text>
        <Text style={previewStyles.previewText}>
          Ceci est un exemple de texte avec la police {config.fontFamily}
        </Text>
      </View>
      
      <View style={previewStyles.colorPreview}>
        <View style={[previewStyles.colorSwatch, { backgroundColor: config.primaryColor }]} />
        <Text style={previewStyles.colorText}>Couleur primaire: {config.primaryColor}</Text>
      </View>
      
      <View style={previewStyles.colorPreview}>
        <View style={[previewStyles.colorSwatch, { backgroundColor: config.secondaryColor }]} />
        <Text style={previewStyles.colorText}>Couleur secondaire: {config.secondaryColor}</Text>
      </View>
    </View>
  );
};
