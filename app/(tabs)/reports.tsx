import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { useInventory } from '@/hooks/useInventory';

export default function ReportsScreen() {
  const { colors, spacing, typography } = useTheme();
  const { articles, movements, isLoading } = useInventory();

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.neutral[50],
    },
    content: {
      paddingHorizontal: spacing.lg,
      paddingTop: 0,
      paddingBottom: spacing.lg,
    },
    header: {
      marginBottom: 0,
      paddingTop: 50, // Compensate for status bar
    },
    title: {
      fontSize: typography.headline['2xl'].fontSize,
      fontWeight: typography.headline['2xl'].fontWeight,
      color: colors.neutral[900],
      marginBottom: spacing.sm,
    },
    subtitle: {
      fontSize: typography.body.base.fontSize,
      color: colors.neutral[600],
    },
    reportCard: {
      backgroundColor: colors.neutral[50],
      borderRadius: 12,
      padding: spacing.lg,
      marginBottom: spacing.md,
      borderWidth: 1,
      borderColor: colors.neutral[200],
    },
    reportHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: spacing.md,
    },
    reportIcon: {
      marginRight: spacing.md,
    },
    reportTitle: {
      fontSize: typography.headline.lg.fontSize,
      fontWeight: typography.headline.lg.fontWeight,
      color: colors.neutral[900],
      flex: 1,
    },
    reportValue: {
      fontSize: typography.headline['2xl'].fontSize,
      fontWeight: typography.headline['2xl'].fontWeight,
      color: colors.primary[600],
    },
    reportDescription: {
      fontSize: typography.body.base.fontSize,
      color: colors.neutral[600],
      marginBottom: spacing.sm,
    },
    reportButton: {
      backgroundColor: colors.primary[100],
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
      borderRadius: 8,
      alignSelf: 'flex-start',
    },
    reportButtonText: {
      color: colors.primary[700],
      fontSize: typography.label.base.fontSize,
      fontWeight: '500',
    },
    metricsGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      marginBottom: spacing['2xl'],
      gap: spacing.md,
    },
    metricCard: {
      backgroundColor: colors.neutral[50],
      borderRadius: 12,
      padding: spacing.lg,
      flex: 1,
      minWidth: '45%',
      borderWidth: 1,
      borderColor: colors.neutral[200],
      alignItems: 'center',
    },
    metricValue: {
      fontSize: typography.headline['2xl'].fontSize,
      fontWeight: typography.headline['2xl'].fontWeight,
      color: colors.neutral[900],
      marginBottom: spacing.xs,
    },
    metricLabel: {
      fontSize: typography.label.base.fontSize,
      color: colors.neutral[600],
      textAlign: 'center',
    },
    emptyState: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      padding: spacing['2xl'],
    },
    emptyStateText: {
      fontSize: typography.body.lg.fontSize,
      color: colors.neutral[600],
      textAlign: 'center',
      marginTop: spacing.md,
    },
  });

  // Calculate report metrics
  const totalArticles = articles.length;
  const totalValue = articles.reduce((sum, article) => 
    sum + (article.price || 0) * article.quantity, 0
  );
  const lowStockItems = articles.filter(article => 
    article.quantity <= article.lowStockThreshold
  ).length;
  const recentMovements = movements.filter(movement => 
    new Date(movement.createdAt) > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
  ).length;

  const reportCards = [
    {
      id: 'stock-value',
      title: 'Total Stock Value',
      value: `$${totalValue.toLocaleString()}`,
      description: 'Current value of all inventory',
      icon: 'cash-outline',
      color: colors.success[500],
    },
    {
      id: 'low-stock',
      title: 'Low Stock Alert',
      value: lowStockItems.toString(),
      description: 'Items below threshold',
      icon: 'warning-outline',
      color: colors.warning[500],
    },
    {
      id: 'recent-movements',
      title: 'Recent Activity',
      value: recentMovements.toString(),
      description: 'Movements this week',
      icon: 'trending-up-outline',
      color: colors.primary[500],
    },
    {
      id: 'total-articles',
      title: 'Total Articles',
      value: totalArticles.toString(),
      description: 'Items in inventory',
      icon: 'cube-outline',
      color: colors.neutral[500],
    },
  ];

  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.emptyState}>
          <Text style={styles.emptyStateText}>Loading reports...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={[]}>
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Reports</Text>
          <Text style={styles.subtitle}>
            Track your inventory performance and insights.
          </Text>
        </View>

        {/* Quick Metrics */}
        <View style={styles.metricsGrid}>
          {reportCards.map((card) => (
            <View key={card.id} style={styles.metricCard}>
              <Text style={styles.metricValue}>{card.value}</Text>
              <Text style={styles.metricLabel}>{card.title}</Text>
            </View>
          ))}
        </View>

        {/* Detailed Reports */}
        <View>
          <Text style={[styles.title, { fontSize: typography.headline.xl.fontSize, marginBottom: spacing.lg }]}>
            Detailed Reports
          </Text>
          
          {reportCards.map((card) => (
            <View key={card.id} style={styles.reportCard}>
              <View style={styles.reportHeader}>
                <Ionicons 
                  name={card.icon as any} 
                  size={24} 
                  color={card.color} 
                  style={styles.reportIcon}
                />
                <Text style={styles.reportTitle}>{card.title}</Text>
                <Text style={styles.reportValue}>{card.value}</Text>
              </View>
              <Text style={styles.reportDescription}>{card.description}</Text>
              <TouchableOpacity style={styles.reportButton}>
                <Text style={styles.reportButtonText}>View Details</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>

        {/* Export Options */}
        <View style={styles.reportCard}>
          <View style={styles.reportHeader}>
            <Ionicons 
              name="download-outline" 
              size={24} 
              color={colors.primary[500]} 
              style={styles.reportIcon}
            />
            <Text style={styles.reportTitle}>Export Data</Text>
          </View>
          <Text style={styles.reportDescription}>
            Export your inventory data to CSV or PDF format
          </Text>
          <View style={{ flexDirection: 'row', gap: spacing.sm }}>
            <TouchableOpacity style={styles.reportButton}>
              <Text style={styles.reportButtonText}>Export CSV</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.reportButton}>
              <Text style={styles.reportButtonText}>Export PDF</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

