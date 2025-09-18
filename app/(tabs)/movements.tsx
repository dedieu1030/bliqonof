import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { useInventory } from '@/hooks/useInventory';
import { Movement } from '@/types';

export default function MovementsScreen() {
  const { colors, spacing, typography } = useTheme();
  const { movements, articles, isLoading } = useInventory();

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
    movementCard: {
      backgroundColor: colors.neutral[50],
      margin: spacing.md,
      padding: spacing.lg,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: colors.neutral[200],
    },
    movementHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: spacing.sm,
    },
    movementType: {
      fontSize: typography.headline.base.fontSize,
      fontWeight: typography.headline.base.fontWeight,
      textTransform: 'uppercase',
    },
    movementDate: {
      fontSize: typography.label.base.fontSize,
      color: colors.neutral[600],
    },
    movementDetails: {
      marginBottom: spacing.sm,
    },
    articleName: {
      fontSize: typography.body.lg.fontSize,
      fontWeight: '500',
      color: colors.neutral[900],
      marginBottom: spacing.xs,
    },
    movementQuantity: {
      fontSize: typography.body.base.fontSize,
      color: colors.neutral[700],
      marginBottom: spacing.xs,
    },
    movementReason: {
      fontSize: typography.label.base.fontSize,
      color: colors.neutral[600],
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

  const getMovementColor = (type: Movement['type']) => {
    switch (type) {
      case 'in':
        return colors.success[500];
      case 'out':
        return colors.error[500];
      case 'adjustment':
        return colors.warning[500];
      case 'transfer':
        return colors.primary[500];
      default:
        return colors.neutral[500];
    }
  };

  const getMovementIcon = (type: Movement['type']) => {
    switch (type) {
      case 'in':
        return 'arrow-down-circle';
      case 'out':
        return 'arrow-up-circle';
      case 'adjustment':
        return 'create';
      case 'transfer':
        return 'swap-horizontal';
      default:
        return 'help-circle';
    }
  };

  const getArticleName = (articleId: string) => {
    const article = articles.find(art => art.id === articleId);
    return article?.name || 'Unknown Article';
  };

  const renderMovement = ({ item }: { item: Movement }) => {
    const movementColor = getMovementColor(item.type);
    const movementIcon = getMovementIcon(item.type);
    
    return (
      <TouchableOpacity style={styles.movementCard}>
        <View style={styles.movementHeader}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}>
            <Ionicons name={movementIcon} size={20} color={movementColor} />
            <Text style={[styles.movementType, { color: movementColor }]}>
              {item.type}
            </Text>
          </View>
          <Text style={styles.movementDate}>
            {new Date(item.createdAt).toLocaleDateString()}
          </Text>
        </View>
        
        <View style={styles.movementDetails}>
          <Text style={styles.articleName}>
            {getArticleName(item.articleId)}
          </Text>
          <Text style={styles.movementQuantity}>
            Quantity: {item.quantity > 0 ? '+' : ''}{item.quantity} units
          </Text>
          <Text style={styles.movementReason}>
            Reason: {item.reason}
          </Text>
          {item.notes && (
            <Text style={styles.movementReason}>
              Notes: {item.notes}
            </Text>
          )}
        </View>
      </TouchableOpacity>
    );
  };

  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.emptyState}>
          <Text style={styles.emptyStateText}>Loading movements...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Movements</Text>
      </View>

      {/* Movements List */}
      {movements.length > 0 ? (
        <FlatList
          data={movements}
          renderItem={renderMovement}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 80 }}
        />
      ) : (
        <View style={styles.emptyState}>
          <Ionicons name="swap-horizontal-outline" size={64} color={colors.neutral[400]} />
          <Text style={styles.emptyStateText}>
            No movements yet. Create your first movement to track inventory changes.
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

