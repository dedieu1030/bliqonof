import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { useInventory } from '@/hooks/useInventory';

export default function DashboardScreen() {
  const { colors, spacing, typography } = useTheme();
  const { articles, movements, isLoading } = useInventory();

  // Calculate dashboard metrics
  const totalArticles = articles.length;
  const lowStockItems = articles.filter(article => 
    article.quantity <= article.lowStockThreshold
  ).length;
  const recentMovements = movements.slice(0, 5);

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
    },
    metricValue: {
      fontSize: typography.headline.xl.fontSize,
      fontWeight: typography.headline.xl.fontWeight,
      color: colors.neutral[900],
      marginBottom: spacing.xs,
    },
    metricLabel: {
      fontSize: typography.label.base.fontSize,
      color: colors.neutral[600],
    },
    section: {
      marginBottom: spacing['2xl'],
    },
    sectionTitle: {
      fontSize: typography.headline.lg.fontSize,
      fontWeight: typography.headline.lg.fontWeight,
      color: colors.neutral[900],
      marginBottom: spacing.md,
    },
    quickActions: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: spacing.md,
    },
    actionButton: {
      backgroundColor: colors.primary[600],
      borderRadius: 12,
      padding: spacing.lg,
      flex: 1,
      minWidth: '45%',
      alignItems: 'center',
      flexDirection: 'row',
      justifyContent: 'center',
    },
    actionButtonText: {
      color: colors.neutral[50],
      fontSize: typography.body.base.fontSize,
      fontWeight: '600',
      marginLeft: spacing.sm,
    },
    lowStockAlert: {
      backgroundColor: colors.warning[50],
      borderColor: colors.warning[200],
      borderWidth: 1,
      borderRadius: 12,
      padding: spacing.lg,
      marginBottom: spacing.lg,
    },
    lowStockText: {
      color: colors.warning[800],
      fontSize: typography.body.base.fontSize,
      fontWeight: '500',
    },
  });

  return (
    <SafeAreaView style={styles.container} edges={[]}>
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Dashboard</Text>
          <Text style={styles.subtitle}>
            Welcome back! Here's your inventory overview.
          </Text>
        </View>

        {/* Low Stock Alert */}
        {lowStockItems > 0 && (
          <View style={styles.lowStockAlert}>
            <Text style={styles.lowStockText}>
              ⚠️ {lowStockItems} item{lowStockItems > 1 ? 's' : ''} running low on stock
            </Text>
          </View>
        )}

        {/* Metrics Grid */}
        <View style={styles.metricsGrid}>
          <View style={styles.metricCard}>
            <Text style={styles.metricValue}>{totalArticles}</Text>
            <Text style={styles.metricLabel}>Total Articles</Text>
          </View>
          <View style={styles.metricCard}>
            <Text style={styles.metricValue}>{lowStockItems}</Text>
            <Text style={styles.metricLabel}>Low Stock</Text>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActions}>
            <TouchableOpacity style={styles.actionButton}>
              <Ionicons name="add" size={20} color={colors.neutral[50]} />
              <Text style={styles.actionButtonText}>Add Article</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton}>
              <Ionicons name="barcode-outline" size={20} color={colors.neutral[50]} />
              <Text style={styles.actionButtonText}>Scan Barcode</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton}>
              <Ionicons name="swap-horizontal" size={20} color={colors.neutral[50]} />
              <Text style={styles.actionButtonText}>New Movement</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton}>
              <Ionicons name="folder-outline" size={20} color={colors.neutral[50]} />
              <Text style={styles.actionButtonText}>Manage Categories</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Recent Activity */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Activity</Text>
          {recentMovements.length > 0 ? (
            <View>
              {recentMovements.map((movement) => (
                <View key={movement.id} style={styles.metricCard}>
                  <Text style={styles.metricLabel}>
                    {movement.type.toUpperCase()} - {movement.quantity} units
                  </Text>
                  <Text style={styles.metricValue}>
                    {new Date(movement.createdAt).toLocaleDateString()}
                  </Text>
                </View>
              ))}
            </View>
          ) : (
            <View style={styles.metricCard}>
              <Text style={styles.metricLabel}>No recent activity</Text>
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

