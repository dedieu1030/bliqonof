import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput, StyleSheet, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { useInventory } from '@/hooks/useInventory';
import { Article } from '@/types';

export default function ArticlesScreen() {
  const { colors, spacing, typography } = useTheme();
  const { articles, categories, isLoading, searchFilters, setSearchFilters } = useInventory();
  const [showFilters, setShowFilters] = useState(false);

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.neutral[50],
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.md,
      borderBottomWidth: 1,
      borderBottomColor: colors.neutral[200],
    },
    title: {
      fontSize: typography.headline['2xl'].fontSize,
      fontWeight: typography.headline['2xl'].fontWeight,
      color: colors.neutral[900],
    },
    searchContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: spacing.lg,
      gap: spacing.md,
    },
    searchInput: {
      flex: 1,
      height: 40,
      backgroundColor: colors.neutral[100],
      borderRadius: 8,
      paddingHorizontal: spacing.md,
      fontSize: typography.body.base.fontSize,
      color: colors.neutral[900],
    },
    filterButton: {
      padding: spacing.sm,
      backgroundColor: colors.neutral[200],
      borderRadius: 8,
    },
    addButton: {
      position: 'absolute',
      bottom: 20,
      right: 20,
      width: 56,
      height: 56,
      borderRadius: 28,
      backgroundColor: colors.primary[600],
      alignItems: 'center',
      justifyContent: 'center',
      shadowColor: colors.neutral[900],
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 8,
      elevation: 8,
    },
    articleCard: {
      backgroundColor: colors.neutral[50],
      margin: spacing.md,
      padding: spacing.lg,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: colors.neutral[200],
    },
    articleHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      marginBottom: spacing.sm,
    },
    articleName: {
      fontSize: typography.headline.lg.fontSize,
      fontWeight: typography.headline.lg.fontWeight,
      color: colors.neutral[900],
      flex: 1,
    },
    articleSku: {
      fontSize: typography.label.base.fontSize,
      color: colors.neutral[600],
      backgroundColor: colors.neutral[200],
      paddingHorizontal: spacing.sm,
      paddingVertical: spacing.xs,
      borderRadius: 4,
    },
    articleDetails: {
      marginBottom: spacing.sm,
    },
    articleQuantity: {
      fontSize: typography.body.base.fontSize,
      color: colors.neutral[700],
      marginBottom: spacing.xs,
    },
    articleLocation: {
      fontSize: typography.label.base.fontSize,
      color: colors.neutral[600],
    },
    articlePrice: {
      fontSize: typography.headline.base.fontSize,
      fontWeight: typography.headline.base.fontWeight,
      color: colors.primary[600],
    },
    lowStockBadge: {
      backgroundColor: colors.warning[100],
      paddingHorizontal: spacing.sm,
      paddingVertical: spacing.xs,
      borderRadius: 4,
      marginTop: spacing.sm,
    },
    lowStockText: {
      fontSize: typography.label.sm.fontSize,
      color: colors.warning[800],
      fontWeight: '500',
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

  const getCategoryName = (categoryId: string) => {
    const category = categories.find(cat => cat.id === categoryId);
    return category?.name || 'Unknown Category';
  };

  const getCategoryColor = (categoryId: string) => {
    const category = categories.find(cat => cat.id === categoryId);
    return category?.color || colors.neutral[500];
  };

  const renderArticle = ({ item }: { item: Article }) => {
    const isLowStock = item.quantity <= item.lowStockThreshold;
    
    return (
      <TouchableOpacity style={styles.articleCard}>
        <View style={styles.articleHeader}>
          <Text style={styles.articleName} numberOfLines={2}>
            {item.name}
          </Text>
          <Text style={styles.articleSku}>{item.sku}</Text>
        </View>
        
        <View style={styles.articleDetails}>
          <Text style={styles.articleQuantity}>
            Quantity: {item.quantity} units
          </Text>
          <Text style={styles.articleLocation}>
            {item.location.warehouse} → {item.location.aisle} → {item.location.shelf}
          </Text>
          {item.price && (
            <Text style={styles.articlePrice}>
              ${item.price.toFixed(2)}
            </Text>
          )}
        </View>
        
        {isLowStock && (
          <View style={styles.lowStockBadge}>
            <Text style={styles.lowStockText}>
              ⚠️ Low Stock ({item.quantity}/{item.lowStockThreshold})
            </Text>
          </View>
        )}
      </TouchableOpacity>
    );
  };

  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.emptyState}>
          <Text style={styles.emptyStateText}>Loading articles...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Articles</Text>
        <TouchableOpacity style={styles.filterButton}>
          <Ionicons name="filter" size={20} color={colors.neutral[700]} />
        </TouchableOpacity>
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search articles..."
          placeholderTextColor={colors.neutral[500]}
          value={searchFilters.query}
          onChangeText={(text) => setSearchFilters({ query: text })}
        />
        <TouchableOpacity style={styles.filterButton}>
          <Ionicons name="search" size={20} color={colors.neutral[700]} />
        </TouchableOpacity>
      </View>

      {/* Articles List */}
      {articles.length > 0 ? (
        <FlatList
          data={articles}
          renderItem={renderArticle}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 80 }}
        />
      ) : (
        <View style={styles.emptyState}>
          <Ionicons name="cube-outline" size={64} color={colors.neutral[400]} />
          <Text style={styles.emptyStateText}>
            {searchFilters.query ? 'No articles found matching your search.' : 'No articles yet. Add your first article to get started.'}
          </Text>
        </View>
      )}

      {/* Add Button */}
      <TouchableOpacity style={styles.addButton}>
        <Ionicons name="add" size={24} color={colors.neutral[50]} />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

