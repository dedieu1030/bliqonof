import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { useAppStore } from '@/store/appStore';
import { useBranding } from '@/hooks/useBranding';
import { 
  FontSelector, 
  ColorSelector, 
  ThemeSelector, 
  BrandingPreview 
} from '@/components/UI/BrandingComponents';
import { FontTest } from '@/components/UI/FontTest';

export default function SettingsScreen() {
  const { colors, spacing, typography } = useTheme();
  const { user, organization, theme, setTheme, logout } = useAppStore();
  const { 
    config, 
    setFontFamily, 
    setPrimaryColor, 
    setSecondaryColor, 
    setTheme: setBrandTheme,
    resetBranding 
  } = useBranding();

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.neutral[50],
    },
    content: {
      paddingHorizontal: spacing.lg,
      paddingTop: 0,
      paddingBottom: spacing.xl,
    },
    header: {
      marginBottom: 0,
      paddingTop: 50, // Compensate for status bar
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
    section: {
      marginBottom: spacing['2xl'],
    },
    sectionTitle: {
      fontSize: typography.headline.lg.fontSize,
      fontWeight: typography.headline.lg.fontWeight,
      color: colors.neutral[900],
      marginBottom: spacing.md,
    },
    settingItem: {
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
    settingLeft: {
      flexDirection: 'row',
      alignItems: 'center',
      flex: 1,
    },
    settingIcon: {
      marginRight: spacing.md,
    },
    settingText: {
      flex: 1,
    },
    settingTitle: {
      fontSize: typography.body.lg.fontSize,
      fontWeight: '500',
      color: colors.neutral[900],
      marginBottom: spacing.xs,
    },
    settingDescription: {
      fontSize: typography.label.base.fontSize,
      color: colors.neutral[600],
    },
    settingValue: {
      fontSize: typography.body.base.fontSize,
      color: colors.neutral[700],
      textTransform: 'capitalize',
    },
    userInfo: {
      backgroundColor: colors.primary[50],
      borderRadius: 12,
      padding: spacing.lg,
      marginBottom: spacing.lg,
      borderWidth: 1,
      borderColor: colors.primary[200],
    },
    userName: {
      fontSize: typography.headline.lg.fontSize,
      fontWeight: typography.headline.lg.fontWeight,
      color: colors.neutral[900],
      marginBottom: spacing.xs,
    },
    userEmail: {
      fontSize: typography.body.base.fontSize,
      color: colors.neutral[600],
      marginBottom: spacing.sm,
    },
    userRole: {
      fontSize: typography.label.base.fontSize,
      color: colors.primary[700],
      backgroundColor: colors.primary[100],
      paddingHorizontal: spacing.sm,
      paddingVertical: spacing.xs,
      borderRadius: 4,
      alignSelf: 'flex-start',
      textTransform: 'capitalize',
    },
    logoutButton: {
      backgroundColor: colors.error[50],
      borderRadius: 12,
      padding: spacing.lg,
      borderWidth: 1,
      borderColor: colors.error[200],
      alignItems: 'center',
    },
    logoutButtonText: {
      color: colors.error[700],
      fontSize: typography.body.lg.fontSize,
      fontWeight: '500',
    },
  });

  const themeOptions = [
    { value: 'light', label: 'Light' },
    { value: 'dark', label: 'Dark' },
    { value: 'auto', label: 'Auto' },
  ];

  const handleThemeChange = (newTheme: 'light' | 'dark' | 'auto') => {
    setTheme(newTheme);
  };

  return (
    <SafeAreaView style={styles.container} edges={[]}>
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Settings</Text>
          <Text style={styles.subtitle}>
            Manage your app preferences and account settings.
          </Text>
        </View>

        {/* User Info */}
        <View style={styles.userInfo}>
          <Text style={styles.userName}>
            {user?.name || 'User Name'}
          </Text>
          <Text style={styles.userEmail}>
            {user?.email || 'user@example.com'}
          </Text>
          <Text style={styles.userRole}>
            {user?.role || 'operator'}
          </Text>
        </View>

        {/* Appearance */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Appearance</Text>
          
          <View style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <Ionicons 
                name="color-palette-outline" 
                size={24} 
                color={colors.neutral[700]} 
                style={styles.settingIcon}
              />
              <View style={styles.settingText}>
                <Text style={styles.settingTitle}>Theme</Text>
                <Text style={styles.settingDescription}>
                  Choose your preferred theme
                </Text>
              </View>
            </View>
            <Text style={styles.settingValue}>{theme}</Text>
          </View>
        </View>

        {/* Organization */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Organization</Text>
          
          <View style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <Ionicons 
                name="business-outline" 
                size={24} 
                color={colors.neutral[700]} 
                style={styles.settingIcon}
              />
              <View style={styles.settingText}>
                <Text style={styles.settingTitle}>Organization</Text>
                <Text style={styles.settingDescription}>
                  {organization?.name || 'No organization'}
                </Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.neutral[400]} />
          </View>

          <View style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <Ionicons 
                name="people-outline" 
                size={24} 
                color={colors.neutral[700]} 
                style={styles.settingIcon}
              />
              <View style={styles.settingText}>
                <Text style={styles.settingTitle}>Team Members</Text>
                <Text style={styles.settingDescription}>
                  Manage team access and permissions
                </Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.neutral[400]} />
          </View>
        </View>

        {/* Notifications */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Notifications</Text>
          
          <View style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <Ionicons 
                name="notifications-outline" 
                size={24} 
                color={colors.neutral[700]} 
                style={styles.settingIcon}
              />
              <View style={styles.settingText}>
                <Text style={styles.settingTitle}>Low Stock Alerts</Text>
                <Text style={styles.settingDescription}>
                  Get notified when items run low
                </Text>
              </View>
            </View>
            <Switch
              value={true}
              onValueChange={() => {}}
              trackColor={{ false: colors.neutral[300], true: colors.primary[300] }}
              thumbColor={colors.primary[500]}
            />
          </View>

          <View style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <Ionicons 
                name="mail-outline" 
                size={24} 
                color={colors.neutral[700]} 
                style={styles.settingIcon}
              />
              <View style={styles.settingText}>
                <Text style={styles.settingTitle}>Email Notifications</Text>
                <Text style={styles.settingDescription}>
                  Receive updates via email
                </Text>
              </View>
            </View>
            <Switch
              value={false}
              onValueChange={() => {}}
              trackColor={{ false: colors.neutral[300], true: colors.primary[300] }}
              thumbColor={colors.primary[500]}
            />
          </View>
        </View>

        {/* Branding */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Personnalisation</Text>
          
          {/* Aperçu du branding */}
          <BrandingPreview />
          
          {/* Test de police */}
          <FontTest />
          
          {/* Sélecteur de police */}
          <FontSelector
            selectedFont={config.fontFamily}
            onFontChange={setFontFamily}
          />
          
          {/* Sélecteur de couleurs */}
          <ColorSelector
            title="Couleur primaire"
            selectedColor={config.primaryColor}
            onColorChange={setPrimaryColor}
          />
          
          <ColorSelector
            title="Couleur secondaire"
            selectedColor={config.secondaryColor}
            onColorChange={setSecondaryColor}
          />
          
          {/* Sélecteur de thème */}
          <ThemeSelector
            selectedTheme={config.theme}
            onThemeChange={setBrandTheme}
          />
          
          {/* Bouton de réinitialisation */}
          <TouchableOpacity 
            style={[styles.settingItem, { backgroundColor: colors.error[50], borderColor: colors.error[200] }]}
            onPress={resetBranding}
          >
            <View style={styles.settingLeft}>
              <Ionicons 
                name="refresh-outline" 
                size={24} 
                color={colors.error[700]} 
                style={styles.settingIcon}
              />
              <View style={styles.settingText}>
                <Text style={[styles.settingTitle, { color: colors.error[700] }]}>
                  Réinitialiser le branding
                </Text>
                <Text style={[styles.settingDescription, { color: colors.error[600] }]}>
                  Restaurer les paramètres par défaut
                </Text>
              </View>
            </View>
          </TouchableOpacity>
        </View>

        {/* Data & Sync */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Data & Sync</Text>
          
          <View style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <Ionicons 
                name="cloud-outline" 
                size={24} 
                color={colors.neutral[700]} 
                style={styles.settingIcon}
              />
              <View style={styles.settingText}>
                <Text style={styles.settingTitle}>Sync Status</Text>
                <Text style={styles.settingDescription}>
                  Last synced: 2 minutes ago
                </Text>
              </View>
            </View>
            <Ionicons name="checkmark-circle" size={20} color={colors.success[500]} />
          </View>

          <View style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <Ionicons 
                name="download-outline" 
                size={24} 
                color={colors.neutral[700]} 
                style={styles.settingIcon}
              />
              <View style={styles.settingText}>
                <Text style={styles.settingTitle}>Export Data</Text>
                <Text style={styles.settingDescription}>
                  Download your inventory data
                </Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.neutral[400]} />
          </View>
        </View>

        {/* Logout */}
        <View style={styles.section}>
          <TouchableOpacity style={styles.logoutButton} onPress={logout}>
            <Text style={styles.logoutButtonText}>Sign Out</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

