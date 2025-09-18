import React from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  TextInput, 
  Switch, 
  StyleSheet, 
  Platform 
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';

// ========================================
// 1. CONTAINERS & LAYOUT
// ========================================

export const SafeAreaContainer: React.FC<{ children: React.ReactNode; style?: any }> = ({ 
  children, 
  style 
}) => {
  const { colors } = useTheme();
  
  return (
    <SafeAreaView 
      style={[styles.container, { backgroundColor: colors.neutral[50] }, style]} 
      edges={['top']}
    >
      {children}
    </SafeAreaView>
  );
};

export const ScreenHeader: React.FC<{
  title: string;
  subtitle?: string;
  rightAction?: React.ReactNode;
}> = ({ title, subtitle, rightAction }) => {
  const { colors, spacing, typography } = useTheme();
  
  const headerStyles = StyleSheet.create({
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.md,
      borderBottomWidth: 1,
      borderBottomColor: colors.neutral[200],
      marginBottom: spacing.lg,
    },
    title: {
      fontSize: typography.headline['2xl'].fontSize,
      fontWeight: typography.headline['2xl'].fontWeight,
      color: colors.neutral[900],
      marginBottom: spacing.xs,
    },
    subtitle: {
      fontSize: typography.body.base.fontSize,
      color: colors.neutral[600],
    },
  });

  return (
    <View style={headerStyles.header}>
      <View style={{ flex: 1 }}>
        <Text style={headerStyles.title}>{title}</Text>
        {subtitle && <Text style={headerStyles.subtitle}>{subtitle}</Text>}
      </View>
      {rightAction}
    </View>
  );
};

// ========================================
// 2. CARDS & CONTENT
// ========================================

export const ContentCard: React.FC<{
  children: React.ReactNode;
  style?: any;
  onPress?: () => void;
}> = ({ children, style, onPress }) => {
  const { colors, spacing } = useTheme();
  
  const cardStyles = StyleSheet.create({
    card: {
      backgroundColor: colors.neutral[50],
      borderRadius: 12,
      padding: spacing.lg,
      marginBottom: spacing.sm,
      borderWidth: 1,
      borderColor: colors.neutral[200],
    },
  });

  if (onPress) {
    return (
      <TouchableOpacity style={[cardStyles.card, style]} onPress={onPress}>
        {children}
      </TouchableOpacity>
    );
  }

  return <View style={[cardStyles.card, style]}>{children}</View>;
};

export const MetricCard: React.FC<{
  value: string | number;
  label: string;
  color?: string;
  style?: any;
}> = ({ value, label, color, style }) => {
  const { colors, spacing, typography } = useTheme();
  
  const metricStyles = StyleSheet.create({
    card: {
      backgroundColor: colors.neutral[50],
      borderRadius: 12,
      padding: spacing.lg,
      flex: 1,
      minWidth: '45%',
      borderWidth: 1,
      borderColor: colors.neutral[200],
      alignItems: 'center',
    },
    value: {
      fontSize: typography.headline['2xl'].fontSize,
      fontWeight: typography.headline['2xl'].fontWeight,
      color: color || colors.neutral[900],
      marginBottom: spacing.xs,
    },
    label: {
      fontSize: typography.label.base.fontSize,
      color: colors.neutral[600],
      textAlign: 'center',
    },
  });

  return (
    <View style={[metricStyles.card, style]}>
      <Text style={metricStyles.value}>{value}</Text>
      <Text style={metricStyles.label}>{label}</Text>
    </View>
  );
};

// ========================================
// 3. SETTINGS & FORMS
// ========================================

export const SettingItem: React.FC<{
  icon: string;
  title: string;
  description: string;
  value?: string;
  type?: 'toggle' | 'chevron' | 'text';
  onPress?: () => void;
  onToggle?: (value: boolean) => void;
  toggleValue?: boolean;
}> = ({ 
  icon, 
  title, 
  description, 
  value, 
  type = 'chevron', 
  onPress, 
  onToggle, 
  toggleValue = false 
}) => {
  const { colors, spacing, typography } = useTheme();
  
  const settingStyles = StyleSheet.create({
    item: {
      backgroundColor: colors.neutral[50],
      borderRadius: 12,
      padding: spacing.lg,
      marginBottom: spacing.sm,
      borderWidth: 1,
      borderColor: colors.neutral[200],
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    left: {
      flexDirection: 'row',
      alignItems: 'center',
      flex: 1,
    },
    icon: {
      marginRight: spacing.md,
    },
    text: {
      flex: 1,
    },
    title: {
      fontSize: typography.body.lg.fontSize,
      fontWeight: '500',
      color: colors.neutral[900],
      marginBottom: spacing.xs,
    },
    description: {
      fontSize: typography.label.base.fontSize,
      color: colors.neutral[600],
    },
    value: {
      fontSize: typography.body.base.fontSize,
      color: colors.neutral[700],
      textTransform: 'capitalize',
    },
  });

  const renderRightElement = () => {
    switch (type) {
      case 'toggle':
        return (
          <Switch
            value={toggleValue}
            onValueChange={onToggle}
            trackColor={{ false: colors.neutral[300], true: colors.primary[300] }}
            thumbColor={colors.primary[500]}
          />
        );
      case 'chevron':
        return <Ionicons name="chevron-forward" size={20} color={colors.neutral[400]} />;
      case 'text':
        return <Text style={settingStyles.value}>{value}</Text>;
      default:
        return null;
    }
  };

  return (
    <TouchableOpacity style={settingStyles.item} onPress={onPress} disabled={type === 'toggle'}>
      <View style={settingStyles.left}>
        <Ionicons 
          name={icon as any} 
          size={24} 
          color={colors.neutral[700]} 
          style={settingStyles.icon}
        />
        <View style={settingStyles.text}>
          <Text style={settingStyles.title}>{title}</Text>
          <Text style={settingStyles.description}>{description}</Text>
        </View>
      </View>
      {renderRightElement()}
    </TouchableOpacity>
  );
};

export const SearchInput: React.FC<{
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  onSearchPress?: () => void;
  onFilterPress?: () => void;
}> = ({ placeholder, value, onChangeText, onSearchPress, onFilterPress }) => {
  const { colors, spacing, typography } = useTheme();
  
  const searchStyles = StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.md,
      gap: spacing.md,
    },
    input: {
      flex: 1,
      height: 40,
      backgroundColor: colors.neutral[100],
      borderRadius: 8,
      paddingHorizontal: spacing.md,
      fontSize: typography.body.base.fontSize,
      color: colors.neutral[900],
    },
    button: {
      padding: spacing.sm,
      backgroundColor: colors.neutral[200],
      borderRadius: 8,
    },
  });

  return (
    <View style={searchStyles.container}>
      <TextInput
        style={searchStyles.input}
        placeholder={placeholder}
        placeholderTextColor={colors.neutral[500]}
        value={value}
        onChangeText={onChangeText}
      />
      {onSearchPress && (
        <TouchableOpacity style={searchStyles.button} onPress={onSearchPress}>
          <Ionicons name="search" size={20} color={colors.neutral[700]} />
        </TouchableOpacity>
      )}
      {onFilterPress && (
        <TouchableOpacity style={searchStyles.button} onPress={onFilterPress}>
          <Ionicons name="filter" size={20} color={colors.neutral[700]} />
        </TouchableOpacity>
      )}
    </View>
  );
};

// ========================================
// 4. BUTTONS & ACTIONS
// ========================================

export const FloatingActionButton: React.FC<{
  onPress: () => void;
  icon?: string;
  size?: number;
}> = ({ onPress, icon = 'add', size = 24 }) => {
  const { colors } = useTheme();
  
  const fabStyles = StyleSheet.create({
    fab: {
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
  });

  return (
    <TouchableOpacity style={fabStyles.fab} onPress={onPress}>
      <Ionicons name={icon as any} size={size} color={colors.neutral[50]} />
    </TouchableOpacity>
  );
};

export const ActionButton: React.FC<{
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'danger';
  style?: any;
}> = ({ title, onPress, variant = 'primary', style }) => {
  const { colors, spacing, typography } = useTheme();
  
  const getButtonStyle = () => {
    switch (variant) {
      case 'primary':
        return {
          backgroundColor: colors.primary[600],
          borderColor: colors.primary[600],
        };
      case 'secondary':
        return {
          backgroundColor: colors.neutral[100],
          borderColor: colors.neutral[200],
        };
      case 'danger':
        return {
          backgroundColor: colors.error[50],
          borderColor: colors.error[200],
        };
      default:
        return {
          backgroundColor: colors.primary[600],
          borderColor: colors.primary[600],
        };
    }
  };

  const getTextColor = () => {
    switch (variant) {
      case 'primary':
        return colors.neutral[50];
      case 'secondary':
        return colors.neutral[700];
      case 'danger':
        return colors.error[700];
      default:
        return colors.neutral[50];
    }
  };

  const buttonStyles = StyleSheet.create({
    button: {
      borderRadius: 12,
      padding: spacing.lg,
      borderWidth: 1,
      alignItems: 'center',
      ...getButtonStyle(),
    },
    text: {
      color: getTextColor(),
      fontSize: typography.body.lg.fontSize,
      fontWeight: '600',
    },
  });

  return (
    <TouchableOpacity style={[buttonStyles.button, style]} onPress={onPress}>
      <Text style={buttonStyles.text}>{title}</Text>
    </TouchableOpacity>
  );
};

// ========================================
// 5. BADGES & INDICATORS
// ========================================

export const Badge: React.FC<{
  text: string;
  type?: 'success' | 'warning' | 'error' | 'info' | 'neutral';
  style?: any;
}> = ({ text, type = 'neutral', style }) => {
  const { colors, spacing, typography } = useTheme();
  
  const getBadgeStyle = () => {
    switch (type) {
      case 'success':
        return {
          backgroundColor: colors.success[100],
          color: colors.success[800],
        };
      case 'warning':
        return {
          backgroundColor: colors.warning[100],
          color: colors.warning[800],
        };
      case 'error':
        return {
          backgroundColor: colors.error[100],
          color: colors.error[800],
        };
      case 'info':
        return {
          backgroundColor: colors.primary[100],
          color: colors.primary[800],
        };
      default:
        return {
          backgroundColor: colors.neutral[200],
          color: colors.neutral[700],
        };
    }
  };

  const badgeStyles = StyleSheet.create({
    badge: {
      paddingHorizontal: spacing.sm,
      paddingVertical: spacing.xs,
      borderRadius: 4,
      alignSelf: 'flex-start',
      ...getBadgeStyle(),
    },
    text: {
      fontSize: typography.label.sm.fontSize,
      fontWeight: '500',
      color: getBadgeStyle().color,
    },
  });

  return (
    <View style={[badgeStyles.badge, style]}>
      <Text style={badgeStyles.text}>{text}</Text>
    </View>
  );
};

// ========================================
// 6. EMPTY STATES
// ========================================

export const EmptyState: React.FC<{
  icon: string;
  title: string;
  description?: string;
  action?: {
    title: string;
    onPress: () => void;
  };
}> = ({ icon, title, description, action }) => {
  const { colors, spacing, typography } = useTheme();
  
  const emptyStyles = StyleSheet.create({
    container: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      padding: spacing['2xl'],
    },
    icon: {
      marginBottom: spacing.lg,
    },
    title: {
      fontSize: typography.body.lg.fontSize,
      color: colors.neutral[600],
      textAlign: 'center',
      marginBottom: spacing.sm,
    },
    description: {
      fontSize: typography.body.base.fontSize,
      color: colors.neutral[500],
      textAlign: 'center',
      marginBottom: spacing.lg,
    },
  });

  return (
    <View style={emptyStyles.container}>
      <Ionicons 
        name={icon as any} 
        size={64} 
        color={colors.neutral[400]} 
        style={emptyStyles.icon}
      />
      <Text style={emptyStyles.title}>{title}</Text>
      {description && <Text style={emptyStyles.description}>{description}</Text>}
      {action && <ActionButton title={action.title} onPress={action.onPress} />}
    </View>
  );
};

// ========================================
// 7. STYLES
// ========================================

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

// ========================================
// 8. EXPORTS
// ========================================

export default {
  SafeAreaContainer,
  ScreenHeader,
  ContentCard,
  MetricCard,
  SettingItem,
  SearchInput,
  FloatingActionButton,
  ActionButton,
  Badge,
  EmptyState,
};
