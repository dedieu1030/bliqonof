// Core Types
export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  organizationId: string;
  createdAt: Date;
  updatedAt: Date;
}

export type UserRole = 'admin' | 'manager' | 'operator';

export interface Organization {
  id: string;
  name: string;
  domain?: string;
  branding: BrandingConfig;
  settings: OrganizationSettings;
  createdAt: Date;
  updatedAt: Date;
}

export interface BrandingConfig {
  logo?: string;
  primaryColor: string;
  secondaryColor: string;
  appName: string;
  welcomeMessage?: string;
}

export interface OrganizationSettings {
  enableMultiWarehouse: boolean;
  enableBarcodeScanning: boolean;
  enableImageUpload: boolean;
  enableAuditLog: boolean;
  lowStockThreshold: number;
}

// Article Types
export interface Article {
  id: string;
  sku: string;
  name: string;
  description?: string;
  categoryId: string;
  tags: string[];
  price?: number;
  quantity: number;
  lowStockThreshold: number;
  location: Location;
  images: ArticleImage[];
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  createdBy: string;
  organizationId: string;
}

export interface ArticleImage {
  id: string;
  url: string;
  isPrimary: boolean;
  createdAt: Date;
}

export interface Location {
  warehouse: string;
  aisle?: string;
  shelf?: string;
  position?: string;
}

// Category Types
export interface Category {
  id: string;
  name: string;
  parentId?: string;
  description?: string;
  color: string;
  icon?: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  organizationId: string;
}

// Movement Types
export interface Movement {
  id: string;
  articleId: string;
  type: MovementType;
  quantity: number;
  reason: string;
  fromLocation?: Location;
  toLocation?: Location;
  notes?: string;
  createdAt: Date;
  createdBy: string;
  organizationId: string;
}

export type MovementType = 'in' | 'out' | 'adjustment' | 'transfer';

// Audit Types
export interface AuditLog {
  id: string;
  userId: string;
  action: string;
  entityType: string;
  entityId: string;
  changes: Record<string, any>;
  timestamp: Date;
  organizationId: string;
}

// Sync Types
export interface SyncStatus {
  lastSync: Date;
  pendingChanges: number;
  isOnline: boolean;
  isSyncing: boolean;
}

export interface PendingChange {
  id: string;
  entityType: string;
  entityId: string;
  action: 'create' | 'update' | 'delete';
  data: any;
  timestamp: Date;
  retryCount: number;
}

// Search & Filter Types
export interface SearchFilters {
  query?: string;
  categoryId?: string;
  tags?: string[];
  lowStock?: boolean;
  location?: Location;
  isActive?: boolean;
}

export interface SearchResult<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
}

// Navigation Types
export type RootStackParamList = {
  '(tabs)': undefined;
  'article/[id]': { id: string };
  'article/new': undefined;
  'category/[id]': { id: string };
  'category/new': undefined;
  'movement/[id]': { id: string };
  'movement/new': { articleId?: string };
  'scan': undefined;
  'settings': undefined;
  'profile': undefined;
};

export type TabParamList = {
  'index': undefined;
  'articles': undefined;
  'movements': undefined;
  'reports': undefined;
  'settings': undefined;
};

// API Types
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// Form Types
export interface ArticleFormData {
  name: string;
  sku: string;
  description?: string;
  categoryId: string;
  tags: string[];
  price?: number;
  quantity: number;
  lowStockThreshold: number;
  location: Location;
}

export interface MovementFormData {
  articleId: string;
  type: MovementType;
  quantity: number;
  reason: string;
  fromLocation?: Location;
  toLocation?: Location;
  notes?: string;
}

export interface CategoryFormData {
  name: string;
  parentId?: string;
  description?: string;
  color: string;
  icon?: string;
}

// State Types
export interface AppState {
  user: User | null;
  organization: Organization | null;
  isOnline: boolean;
  syncStatus: SyncStatus;
  theme: 'light' | 'dark' | 'auto';
}

export interface InventoryState {
  articles: Article[];
  categories: Category[];
  movements: Movement[];
  searchFilters: SearchFilters;
  isLoading: boolean;
  error: string | null;
}

