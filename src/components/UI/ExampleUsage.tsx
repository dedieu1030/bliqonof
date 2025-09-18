import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { 
  SafeAreaContainer, 
  ScreenHeader, 
  ContentCard, 
  SettingItem, 
  ActionButton,
  Badge 
} from './Components';
import { useTheme } from '@/hooks/useTheme';
import { useAppStore } from '@/store/appStore';

// Exemple d'utilisation des composants dans l'écran Settings
export const SettingsScreenExample = () => {
  const { colors, spacing, typography } = useTheme();
  const { user, organization, theme, setTheme, logout } = useAppStore();

  return (
    <SafeAreaContainer>
      <ScrollView style={{ paddingHorizontal: spacing.lg, paddingTop: spacing.md }}>
        {/* Header */}
        <ScreenHeader
          title="Settings"
          subtitle="Manage your app preferences and account settings."
        />

        {/* User Info Card */}
        <ContentCard style={{ 
          backgroundColor: colors.primary[50], 
          borderColor: colors.primary[200] 
        }}>
          <Text style={{ 
            fontSize: typography.headline.lg.fontSize, 
            fontWeight: typography.headline.lg.fontWeight,
            color: colors.neutral[900],
            marginBottom: spacing.xs 
          }}>
            {user?.name || 'User Name'}
          </Text>
          <Text style={{ 
            fontSize: typography.body.base.fontSize, 
            color: colors.neutral[600],
            marginBottom: spacing.sm 
          }}>
            {user?.email || 'user@example.com'}
          </Text>
          <Badge 
            text={user?.role || 'operator'} 
            type="info" 
          />
        </ContentCard>

        {/* Appearance Section */}
        <View style={{ marginBottom: spacing.xl }}>
          <Text style={{ 
            fontSize: typography.headline.lg.fontSize, 
            fontWeight: typography.headline.lg.fontWeight,
            color: colors.neutral[900],
            marginBottom: spacing.md 
          }}>
            Appearance
          </Text>
          
          <SettingItem
            icon="color-palette-outline"
            title="Theme"
            description="Choose your preferred theme"
            type="text"
            value={theme}
            onPress={() => console.log('Theme pressed')}
          />
        </View>

        {/* Organization Section */}
        <View style={{ marginBottom: spacing.xl }}>
          <Text style={{ 
            fontSize: typography.headline.lg.fontSize, 
            fontWeight: typography.headline.lg.fontWeight,
            color: colors.neutral[900],
            marginBottom: spacing.md 
          }}>
            Organization
          </Text>
          
          <SettingItem
            icon="business-outline"
            title="Organization"
            description={organization?.name || 'No organization'}
            type="chevron"
            onPress={() => console.log('Organization pressed')}
          />

          <SettingItem
            icon="people-outline"
            title="Team Members"
            description="Manage team access and permissions"
            type="chevron"
            onPress={() => console.log('Team pressed')}
          />
        </View>

        {/* Notifications Section */}
        <View style={{ marginBottom: spacing.xl }}>
          <Text style={{ 
            fontSize: typography.headline.lg.fontSize, 
            fontWeight: typography.headline.lg.fontWeight,
            color: colors.neutral[900],
            marginBottom: spacing.md 
          }}>
            Notifications
          </Text>
          
          <SettingItem
            icon="notifications-outline"
            title="Low Stock Alerts"
            description="Get notified when items run low"
            type="toggle"
            toggleValue={true}
            onToggle={(value) => console.log('Low stock toggle:', value)}
          />

          <SettingItem
            icon="mail-outline"
            title="Email Notifications"
            description="Receive updates via email"
            type="toggle"
            toggleValue={false}
            onToggle={(value) => console.log('Email toggle:', value)}
          />
        </View>

        {/* Data & Sync Section */}
        <View style={{ marginBottom: spacing.xl }}>
          <Text style={{ 
            fontSize: typography.headline.lg.fontSize, 
            fontWeight: typography.headline.lg.fontWeight,
            color: colors.neutral[900],
            marginBottom: spacing.md 
          }}>
            Data & Sync
          </Text>
          
          <SettingItem
            icon="cloud-outline"
            title="Sync Status"
            description="Last synced: 2 minutes ago"
            type="text"
            value="✓"
          />

          <SettingItem
            icon="download-outline"
            title="Export Data"
            description="Download your inventory data"
            type="chevron"
            onPress={() => console.log('Export pressed')}
          />
        </View>

        {/* Logout Button */}
        <ActionButton
          title="Sign Out"
          onPress={logout}
          variant="danger"
        />
      </ScrollView>
    </SafeAreaContainer>
  );
};

// Exemple d'utilisation dans l'écran Dashboard
export const DashboardScreenExample = () => {
  const { spacing } = useTheme();

  return (
    <SafeAreaContainer>
      <ScrollView style={{ paddingHorizontal: spacing.lg, paddingTop: spacing.md }}>
        <ScreenHeader
          title="Dashboard"
          subtitle="Welcome back! Here's your inventory overview."
        />

        {/* Metrics Grid */}
        <View style={{ 
          flexDirection: 'row', 
          flexWrap: 'wrap', 
          marginBottom: spacing.xl,
          gap: spacing.md 
        }}>
          <MetricCard value="42" label="Total Articles" />
          <MetricCard value="3" label="Low Stock" color="#F59E0B" />
        </View>

        {/* Quick Actions */}
        <ContentCard>
          <Text style={{ 
            fontSize: 18, 
            fontWeight: '600', 
            marginBottom: spacing.md 
          }}>
            Quick Actions
          </Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md }}>
            <ActionButton title="Add Article" onPress={() => {}} style={{ flex: 1, minWidth: '45%' }} />
            <ActionButton title="Scan Barcode" onPress={() => {}} style={{ flex: 1, minWidth: '45%' }} />
          </View>
        </ContentCard>
      </ScrollView>

      <FloatingActionButton onPress={() => console.log('FAB pressed')} />
    </SafeAreaContainer>
  );
};

