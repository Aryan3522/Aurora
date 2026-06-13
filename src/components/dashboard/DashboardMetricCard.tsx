import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Typography } from '../ui/typography';
import { LucideDroplet, LucideMoon, LucideCheckCircle, LucideUtensils, LucidePlus } from 'lucide-react-native';

interface DashboardMetricCardProps {
  title: string;
  value: string | number;
  unit: string;
  icon: any;
  color: string;
  onPress: () => void;
  subtitle?: string;
}

export function DashboardMetricCard({ 
  title, 
  value, 
  unit, 
  icon: Icon, 
  color, 
  onPress,
  subtitle
}: DashboardMetricCardProps) {
  return (
    <TouchableOpacity 
      activeOpacity={0.8} 
      onPress={onPress} 
      style={styles.card}
    >
      <View style={styles.header}>
        <View style={[styles.iconContainer, { backgroundColor: `${color}15` }]}>
          <Icon size={18} color={color} />
        </View>
        <View style={styles.addButton}>
          <LucidePlus size={16} color="#A1A1AA" />
        </View>
      </View>
      
      <View style={styles.content}>
        <Typography variant="small" className="text-secondary-light dark:text-secondary-dark font-medium tracking-wide uppercase">
          {title}
        </Typography>
        <View style={styles.valueRow}>
          <Typography style={styles.value}>{value}</Typography>
          {unit && <Typography style={styles.unit}>{unit}</Typography>}
        </View>
        {subtitle && (
          <Typography variant="small" className="text-secondary-light dark:text-secondary-dark mt-1">
            {subtitle}
          </Typography>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'rgba(24, 24, 27, 0.4)', // Darker glass
    borderRadius: 24,
    padding: 20,
    width: '48%', // Allows 2 column grid with gap
    minHeight: 140,
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.03)',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  iconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  valueRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginTop: 4,
  },
  value: {
    fontSize: 28,
    fontWeight: '700',
    color: '#F8FAFC',
  },
  unit: {
    fontSize: 14,
    color: '#A1A1AA',
    marginLeft: 4,
    fontWeight: '500',
  },
});
