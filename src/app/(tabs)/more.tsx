import React from 'react';
import { View, ScrollView, SafeAreaView, TouchableOpacity, Alert, StyleSheet, Platform, ViewStyle, TextStyle } from 'react-native';
import { useRouter } from 'expo-router';
import { Typography } from '@/src/components/ui/typography';
import { Card } from '@/src/components/ui/card';
import { useUserStore } from '@/src/store/use-user-store';
import { authService } from '@/src/services/auth.service';
import { useAuthStore } from '@/src/store/use-auth-store';
import { LucideMoon, LucideUtensils, LucideUser, LucideSettings, LucideLogOut, LucideShield, LucideBell, LucideCircleHelp, LucideTrash2, LucideDatabase } from 'lucide-react-native';

export default function MoreScreen() {
  const { profile, clearProfile, clearLogs, clearAllData } = useUserStore();
  const { setSession } = useAuthStore();
  const router = useRouter();

  const handleClearLogs = () => {
    const performClear = () => {
      clearLogs();
      if (Platform.OS !== 'web') {
        Alert.alert('Success', 'All health logs have been cleared.');
      }
    };

    if (Platform.OS === 'web') {
      if (window.confirm('Delete all health logs? This cannot be undone.')) {
        performClear();
      }
    } else {
      Alert.alert(
        'Delete Logs',
        'Are you sure you want to delete all health logs? This cannot be undone.',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Delete', style: 'destructive', onPress: performClear }
        ]
      );
    }
  };

  const handleClearAllData = () => {
    const performClear = () => {
      clearAllData();
      if (Platform.OS !== 'web') {
        Alert.alert('Success', 'All your data has been reset.');
      }
    };

    if (Platform.OS === 'web') {
      if (window.confirm('Delete EVERYTHING? All logs, habits, and preferences will be wiped.')) {
        performClear();
      }
    } else {
      Alert.alert(
        'Reset App',
        'Are you sure you want to delete EVERYTHING? All logs, habits, and preferences will be wiped. This cannot be undone.',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Reset Everything', style: 'destructive', onPress: performClear }
        ]
      );
    }
  };

  const handleLogout = async () => {
    const performLogout = async () => {
      try {
        await authService.signOut();
        setSession(null);
        clearProfile();
      } catch (error) {
        console.error('Logout error:', error);
        if (Platform.OS !== 'web') {
          Alert.alert('Error', 'Failed to log out properly.');
        }
      }
    };

    if (Platform.OS === 'web') {
      if (window.confirm('Are you sure you want to log out?')) {
        await performLogout();
      }
    } else {
      Alert.alert(
        'Logout',
        'Are you sure you want to log out?',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Logout', style: 'destructive', onPress: performLogout }
        ]
      );
    }
  };

  const MenuLink = ({ icon: Icon, title, subtitle, color, onPress }: any) => (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7} style={styles.menuItem as ViewStyle}>
      <Card style={styles.menuCard as ViewStyle}>
        <View style={styles.menuContent as ViewStyle}>
          <View style={[styles.iconWrapper as ViewStyle, { backgroundColor: `${color}15` }]}>
            <Icon size={22} color={color} />
          </View>
          <View style={styles.menuTextWrapper as ViewStyle}>
            <Typography variant="bodyLarge" style={styles.menuTitle as TextStyle}>{title}</Typography>
            {subtitle && <Typography variant="small" style={styles.menuSubtitle as TextStyle}>{subtitle}</Typography>}
          </View>
        </View>
      </Card>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container as ViewStyle}>
      <ScrollView 
        style={styles.scrollView as ViewStyle} 
        contentContainerStyle={styles.scrollContent as ViewStyle}
        showsVerticalScrollIndicator={false}
      >
        <Typography variant="h1" style={styles.pageTitle as TextStyle}>More</Typography>

        {/* Profile Section */}
        <View style={styles.profileSection as ViewStyle}>
          <View style={styles.avatarWrapper as ViewStyle}>
            <View style={styles.avatarInner as ViewStyle}>
              <LucideUser size={40} color="#6366F1" />
            </View>
          </View>
          <Typography variant="h2" style={styles.userName as TextStyle}>{profile?.name || 'Friend'}</Typography>
          <View style={styles.activityBadge as ViewStyle}>
            <Typography variant="small" style={styles.activityText as TextStyle}>
              {profile?.activity_level?.replace('_', ' ').toUpperCase() || 'MODERATE'} ACTIVITY
            </Typography>
          </View>
        </View>

        <View style={styles.section as ViewStyle}>
          <Typography variant="caption" style={styles.sectionLabel as TextStyle}>HEALTH TRACKING</Typography>
          <MenuLink 
            icon={LucideMoon} 
            title="Sleep" 
            subtitle="View sleep trends and cycles" 
            color="#8B5CF6" 
            onPress={() => router.push('/(tabs)/sleep')} 
          />
          <MenuLink 
            icon={LucideUtensils} 
            title="Nutrition" 
            subtitle="Manage meals and macros" 
            color="#F59E0B" 
            onPress={() => router.push('/(tabs)/nutrition')} 
          />
        </View>

        <View style={styles.section as ViewStyle}>
          <Typography variant="caption" style={styles.sectionLabel as TextStyle}>ACCOUNT & SECURITY</Typography>
          <MenuLink 
            icon={LucideSettings} 
            title="Preferences" 
            subtitle="Notification and app settings"
            color="#64748B" 
            onPress={() => {}} 
          />
          <MenuLink 
            icon={LucideShield} 
            title="Privacy" 
            subtitle="Your data is encrypted and safe"
            color="#10B981" 
            onPress={() => {}} 
          />
          <MenuLink 
            icon={LucideBell} 
            title="Notifications" 
            color="#3B82F6" 
            onPress={() => {}} 
          />
        </View>

        <View style={styles.section as ViewStyle}>
          <Typography variant="caption" style={styles.sectionLabel as TextStyle}>DATA MANAGEMENT</Typography>
          <MenuLink 
            icon={LucideTrash2} 
            title="Clear Health Logs" 
            subtitle="Delete hydration, sleep, and nutrition history"
            color="#F87171" 
            onPress={handleClearLogs} 
          />
          <MenuLink 
            icon={LucideDatabase} 
            title="Reset All Data" 
            subtitle="Wipe everything and start fresh"
            color="#EF4444" 
            onPress={handleClearAllData} 
          />
        </View>

        <View style={styles.section as ViewStyle}>
          <Typography variant="caption" style={styles.sectionLabel as TextStyle}>SUPPORT</Typography>
          <MenuLink 
            icon={LucideCircleHelp} 
            title="Help Center" 
            color="#A1A1AA" 
            onPress={() => {}} 
          />
        </View>

        <TouchableOpacity 
          onPress={handleLogout}
          style={styles.logoutButton as ViewStyle}
          activeOpacity={0.8}
        >
          <LucideLogOut size={20} color="#EF4444" style={{ marginRight: 12 }} />
          <Typography style={styles.logoutText as TextStyle}>Log Out</Typography>
        </TouchableOpacity>

        <View style={styles.footer as ViewStyle}>
          <Typography variant="small" style={styles.versionText as TextStyle}>Aurora Health v1.0.0</Typography>
        </View>
        
        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#09090B',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 32,
    paddingBottom: 40,
  },
  pageTitle: {
    color: '#FFFFFF',
    marginBottom: 32,
  },
  profileSection: {
    alignItems: 'center',
    marginBottom: 48,
  },
  avatarWrapper: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(99, 102, 241, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(99, 102, 241, 0.2)',
  },
  avatarInner: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(99, 102, 241, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  userName: {
    color: '#FFFFFF',
    marginBottom: 8,
  },
  activityBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  activityText: {
    color: '#A1A1AA',
    fontWeight: '700',
    letterSpacing: 1,
    fontSize: 10,
  },
  section: {
    marginBottom: 32,
  },
  sectionLabel: {
    color: '#71717A',
    fontWeight: '700',
    letterSpacing: 1.5,
    marginBottom: 16,
    marginLeft: 4,
  },
  menuItem: {
    marginBottom: 12,
  },
  menuCard: {
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 20,
    backgroundColor: '#18181B',
  },
  menuContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconWrapper: {
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  menuTextWrapper: {
    flex: 1,
  },
  menuTitle: {
    color: '#F8FAFC',
    fontWeight: '700',
  },
  menuSubtitle: {
    color: '#71717A',
    marginTop: 2,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(239, 68, 68, 0.08)',
    paddingVertical: 18,
    borderRadius: 20,
    marginTop: 16,
    borderWidth: 1,
    borderColor: 'rgba(239, 68, 68, 0.2)',
  },
  logoutText: {
    color: '#EF4444',
    fontWeight: '700',
    fontSize: 16,
  },
  footer: {
    alignItems: 'center',
    marginTop: 40,
  },
  versionText: {
    color: '#3F3F46',
  },
});
