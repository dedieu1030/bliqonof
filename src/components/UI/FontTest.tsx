import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '@/hooks/useTheme';
import { useBranding } from '@/hooks/useBranding';

export const FontTest: React.FC = () => {
  const { colors, spacing } = useTheme();
  const { typography } = useBranding();

  const styles = StyleSheet.create({
    container: {
      backgroundColor: colors.neutral[50],
      padding: spacing.lg,
      borderRadius: 12,
      margin: spacing.md,
      borderWidth: 1,
      borderColor: colors.neutral[200],
    },
    title: {
      fontSize: typography.headline.lg.fontSize,
      fontWeight: typography.headline.lg.fontWeight,
      color: colors.neutral[900],
      marginBottom: spacing.md,
    },
    text: {
      fontSize: typography.body.base.fontSize,
      color: colors.neutral[700],
      marginBottom: spacing.sm,
    },
    smallText: {
      fontSize: typography.body.sm.fontSize,
      color: colors.neutral[600],
    },
  });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Test de Police</Text>
      <Text style={styles.text}>
        Ceci est un exemple de texte avec la police actuelle.
      </Text>
      <Text style={styles.smallText}>
        Police: {typography.headline.lg.fontFamily}
      </Text>
    </View>
  );
};

