import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function AppBar() {
  return (
    <View style={styles.appBar}>
      <View style={styles.content}>
        {/* Date et heure */}
        <View style={styles.leftSection}>
          <Text style={styles.time}>09:41</Text>
          <Text style={styles.date}>Mardi 9 Déc</Text>
        </View>

        {/* Actions */}
        <View style={styles.rightSection}>
          <TouchableOpacity style={styles.actionButton}>
            <Ionicons name="grid-outline" size={24} color="#007AFF" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <Ionicons name="add-circle" size={28} color="#007AFF" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  appBar: {
    height: 75,
    backgroundColor: '#f9f9f9',
    justifyContent: 'flex-end',
    borderBottomWidth: 0.5,
    borderBottomColor: 'rgba(0, 0, 0, 0.1)',
  },
  content: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 10,
  },
  leftSection: {
    flex: 1,
  },
  time: {
    fontSize: 32,
    fontWeight: '700',
    color: '#000',
    letterSpacing: -0.5,
  },
  date: {
    fontSize: 13,
    color: '#8E8E93',
    marginTop: 2,
  },
  rightSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  actionButton: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
});