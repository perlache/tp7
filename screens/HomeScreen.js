import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function HomeScreen({ navigation }) {
  const cards = [
    { id: 1, title: 'Projets', icon: 'folder', color: '#007AFF', count: 12 },
    { id: 2, title: 'Tâches', icon: 'checkmark-circle', color: '#34C759', count: 24 },
    { id: 3, title: 'Messages', icon: 'mail', color: '#FF9500', count: 8 },
    { id: 4, title: 'Notifications', icon: 'notifications', color: '#FF3B30', count: 5 },
  ];

  return (
    <ScrollView style={styles.container}>
      {/* En-tête de bienvenue */}
      <View style={styles.header}>
        <Text style={styles.greeting}>Bonjour ! 👋</Text>
        <Text style={styles.subtitle}>Que voulez-vous faire aujourd'hui ?</Text>
      </View>

      {/* Grille de cartes */}
      <View style={styles.cardsGrid}>
        {cards.map((card) => (
          <TouchableOpacity
            key={card.id}
            style={[styles.card, { backgroundColor: card.color }]}
            onPress={() => navigation.navigate('Details', { id: card.id, title: card.title })}
          >
            <Ionicons name={card.icon} size={40} color="#fff" />
            <Text style={styles.cardTitle}>{card.title}</Text>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{card.count}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      {/* Section activités récentes */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Activités récentes</Text>
        
        <View style={styles.activityItem}>
          <View style={[styles.activityIcon, { backgroundColor: '#E3F2FD' }]}>
            <Ionicons name="document-text" size={20} color="#007AFF" />
          </View>
          <View style={styles.activityContent}>
            <Text style={styles.activityTitle}>Nouveau document créé</Text>
            <Text style={styles.activityTime}>Il y a 2 heures</Text>
          </View>
        </View>

        <View style={styles.activityItem}>
          <View style={[styles.activityIcon, { backgroundColor: '#FFF3E0' }]}>
            <Ionicons name="people" size={20} color="#FF9500" />
          </View>
          <View style={styles.activityContent}>
            <Text style={styles.activityTitle}>Réunion d'équipe</Text>
            <Text style={styles.activityTime}>Il y a 5 heures</Text>
          </View>
        </View>

        <View style={styles.activityItem}>
          <View style={[styles.activityIcon, { backgroundColor: '#E8F5E9' }]}>
            <Ionicons name="checkmark-done" size={20} color="#34C759" />
          </View>
          <View style={styles.activityContent}>
            <Text style={styles.activityTitle}>Tâche terminée</Text>
            <Text style={styles.activityTime}>Hier</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#fff',
    padding: 20,
    marginBottom: 15,
  },
  greeting: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: '#999',
  },
  cardsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 10,
  },
  card: {
    width: '47%',
    height: 140,
    margin: '1.5%',
    borderRadius: 15,
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  cardTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 10,
  },
  badge: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: 'rgba(255,255,255,0.3)',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  badgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  section: {
    backgroundColor: '#fff',
    margin: 10,
    borderRadius: 15,
    padding: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  activityIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  activityContent: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 15,
    color: '#333',
    marginBottom: 3,
  },
  activityTime: {
    fontSize: 12,
    color: '#999',
  },
});