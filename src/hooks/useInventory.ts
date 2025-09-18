import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useState, useEffect } from 'react';
import { Alert } from 'react-native';
import { useAppStore } from '@/store/appStore';
import { useInventoryStore } from '@/store/inventoryStore';
import { Article, Movement, Category, SearchFilters } from '@/types';

// Mock data for development
const mockArticles: Article[] = [
  {
    id: '1',
    sku: 'SKU001',
    name: 'iPhone 15 Pro',
    description: 'Latest iPhone with Pro features',
    categoryId: 'cat1',
    tags: ['electronics', 'phone', 'apple'],
    price: 999,
    quantity: 25,
    lowStockThreshold: 5,
    location: {
      warehouse: 'Main Warehouse',
      aisle: 'A1',
      shelf: 'S1',
      position: 'P1',
    },
    images: [],
    isActive: true,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
    createdBy: 'user1',
    organizationId: 'org1',
  },
  {
    id: '2',
    sku: 'SKU002',
    name: 'MacBook Pro 16"',
    description: 'Professional laptop for developers',
    categoryId: 'cat1',
    tags: ['electronics', 'laptop', 'apple'],
    price: 2499,
    quantity: 3,
    lowStockThreshold: 2,
    location: {
      warehouse: 'Main Warehouse',
      aisle: 'A2',
      shelf: 'S2',
      position: 'P1',
    },
    images: [],
    isActive: true,
    createdAt: new Date('2024-01-02'),
    updatedAt: new Date('2024-01-02'),
    createdBy: 'user1',
    organizationId: 'org1',
  },
];

const mockCategories: Category[] = [
  {
    id: 'cat1',
    name: 'Electronics',
    description: 'Electronic devices and accessories',
    color: '#3b82f6',
    icon: 'phone-portrait-outline',
    isActive: true,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
    organizationId: 'org1',
  },
  {
    id: 'cat2',
    name: 'Accessories',
    description: 'Phone and laptop accessories',
    color: '#10b981',
    icon: 'headset-outline',
    isActive: true,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
    organizationId: 'org1',
  },
];

const mockMovements: Movement[] = [
  {
    id: 'mov1',
    articleId: '1',
    type: 'in',
    quantity: 10,
    reason: 'New shipment received',
    notes: 'Fresh stock from supplier',
    createdAt: new Date('2024-01-15'),
    createdBy: 'user1',
    organizationId: 'org1',
  },
  {
    id: 'mov2',
    articleId: '2',
    type: 'out',
    quantity: 2,
    reason: 'Sale to customer',
    notes: 'Customer purchase',
    createdAt: new Date('2024-01-14'),
    createdBy: 'user1',
    organizationId: 'org1',
  },
];

export function useInventory() {
  const { organization } = useAppStore();
  const { searchFilters, setSearchFilters } = useInventoryStore();
  const queryClient = useQueryClient();

  // Articles
  const {
    data: articles = [],
    isLoading: articlesLoading,
    error: articlesError,
  } = useQuery({
    queryKey: ['articles', organization?.id],
    queryFn: async () => {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      return mockArticles;
    },
    enabled: !!organization?.id,
  });

  // Categories
  const {
    data: categories = [],
    isLoading: categoriesLoading,
    error: categoriesError,
  } = useQuery({
    queryKey: ['categories', organization?.id],
    queryFn: async () => {
      await new Promise(resolve => setTimeout(resolve, 500));
      return mockCategories;
    },
    enabled: !!organization?.id,
  });

  // Movements
  const {
    data: movements = [],
    isLoading: movementsLoading,
    error: movementsError,
  } = useQuery({
    queryKey: ['movements', organization?.id],
    queryFn: async () => {
      await new Promise(resolve => setTimeout(resolve, 800));
      return mockMovements;
    },
    enabled: !!organization?.id,
  });

  // Create Article
  const createArticleMutation = useMutation({
    mutationFn: async (articleData: Partial<Article>) => {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      const newArticle: Article = {
        id: Date.now().toString(),
        sku: articleData.sku || `SKU${Date.now()}`,
        name: articleData.name || '',
        description: articleData.description,
        categoryId: articleData.categoryId || '',
        tags: articleData.tags || [],
        price: articleData.price,
        quantity: articleData.quantity || 0,
        lowStockThreshold: articleData.lowStockThreshold || 0,
        location: articleData.location || { warehouse: 'Main Warehouse' },
        images: articleData.images || [],
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date(),
        createdBy: 'current-user',
        organizationId: organization?.id || '',
      };
      return newArticle;
    },
    onSuccess: (newArticle) => {
      queryClient.setQueryData(['articles', organization?.id], (old: Article[]) => [
        ...(old || []),
        newArticle,
      ]);
      Alert.alert('Success', 'Article created successfully');
    },
    onError: (error) => {
      Alert.alert('Error', 'Failed to create article');
      console.error('Create article error:', error);
    },
  });

  // Update Article
  const updateArticleMutation = useMutation({
    mutationFn: async ({ id, ...updates }: Partial<Article> & { id: string }) => {
      await new Promise(resolve => setTimeout(resolve, 1000));
      return { id, ...updates, updatedAt: new Date() };
    },
    onSuccess: (updatedArticle) => {
      queryClient.setQueryData(['articles', organization?.id], (old: Article[]) =>
        old?.map(article => article.id === updatedArticle.id ? { ...article, ...updatedArticle } : article) || []
      );
      Alert.alert('Success', 'Article updated successfully');
    },
    onError: (error) => {
      Alert.alert('Error', 'Failed to update article');
      console.error('Update article error:', error);
    },
  });

  // Delete Article
  const deleteArticleMutation = useMutation({
    mutationFn: async (id: string) => {
      await new Promise(resolve => setTimeout(resolve, 500));
      return id;
    },
    onSuccess: (deletedId) => {
      queryClient.setQueryData(['articles', organization?.id], (old: Article[]) =>
        old?.filter(article => article.id !== deletedId) || []
      );
      Alert.alert('Success', 'Article deleted successfully');
    },
    onError: (error) => {
      Alert.alert('Error', 'Failed to delete article');
      console.error('Delete article error:', error);
    },
  });

  // Create Movement
  const createMovementMutation = useMutation({
    mutationFn: async (movementData: Partial<Movement>) => {
      await new Promise(resolve => setTimeout(resolve, 1000));
      const newMovement: Movement = {
        id: Date.now().toString(),
        articleId: movementData.articleId || '',
        type: movementData.type || 'in',
        quantity: movementData.quantity || 0,
        reason: movementData.reason || '',
        fromLocation: movementData.fromLocation,
        toLocation: movementData.toLocation,
        notes: movementData.notes,
        createdAt: new Date(),
        createdBy: 'current-user',
        organizationId: organization?.id || '',
      };
      return newMovement;
    },
    onSuccess: (newMovement) => {
      queryClient.setQueryData(['movements', organization?.id], (old: Movement[]) => [
        ...(old || []),
        newMovement,
      ]);
      
      // Update article quantity
      queryClient.setQueryData(['articles', organization?.id], (old: Article[]) =>
        old?.map(article => {
          if (article.id === newMovement.articleId) {
            const quantityChange = newMovement.type === 'in' ? newMovement.quantity : -newMovement.quantity;
            return { ...article, quantity: article.quantity + quantityChange };
          }
          return article;
        }) || []
      );
      
      Alert.alert('Success', 'Movement created successfully');
    },
    onError: (error) => {
      Alert.alert('Error', 'Failed to create movement');
      console.error('Create movement error:', error);
    },
  });

  // Filtered articles based on search filters
  const filteredArticles = articles.filter(article => {
    if (searchFilters.query) {
      const query = searchFilters.query.toLowerCase();
      const matchesQuery = 
        article.name.toLowerCase().includes(query) ||
        article.sku.toLowerCase().includes(query) ||
        article.description?.toLowerCase().includes(query) ||
        article.tags.some(tag => tag.toLowerCase().includes(query));
      
      if (!matchesQuery) return false;
    }

    if (searchFilters.categoryId && article.categoryId !== searchFilters.categoryId) {
      return false;
    }

    if (searchFilters.lowStock && article.quantity > article.lowStockThreshold) {
      return false;
    }

    if (searchFilters.isActive !== undefined && article.isActive !== searchFilters.isActive) {
      return false;
    }

    return true;
  });

  const isLoading = articlesLoading || categoriesLoading || movementsLoading;
  const error = articlesError || categoriesError || movementsError;

  return {
    // Data
    articles: filteredArticles,
    categories,
    movements,
    searchFilters,
    
    // Loading states
    isLoading,
    articlesLoading,
    categoriesLoading,
    movementsLoading,
    
    // Errors
    error,
    articlesError,
    categoriesError,
    movementsError,
    
    // Actions
    setSearchFilters,
    
    // Mutations
    createArticle: createArticleMutation.mutate,
    updateArticle: updateArticleMutation.mutate,
    deleteArticle: deleteArticleMutation.mutate,
    createMovement: createMovementMutation.mutate,
    
    // Mutation states
    isCreatingArticle: createArticleMutation.isPending,
    isUpdatingArticle: updateArticleMutation.isPending,
    isDeletingArticle: deleteArticleMutation.isPending,
    isCreatingMovement: createMovementMutation.isPending,
  };
}

