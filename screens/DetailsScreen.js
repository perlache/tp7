import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function DetailsScreen({ route }) {
  const { id, title } = route.params || {};
  
  return (
    <ScrollView style={styles.container}>
      {/* En-tête avec ID */}
      <View style={styles.header}>
        <View style={styles.idBadge}>
          <Text style={styles.idText}>ID: {id}</Text>
        </View>
        <Text style={styles.title}>{title || 'Détails'}</Text>
        <Text style={styles.subtitle}>Informations détaillées de l'élément</Text>
      </View>

      {/* Carte d'informations */}
      <View style={styles.infoCard}>
        <View style={styles.infoRow}>
          <Ionicons name="calendar" size={20} color="#007AFF" />
          <View style={styles.infoContent}>
            <Text style={styles.infoLabel}>Date de création</Text>
            <Text style={styles.infoValue}>09 Décembre 2025</Text>
          </View>
        </View>

        <View style={styles.infoRow}>
          <Ionicons name="person" size={20} color="#34C759" />
          <View style={styles.infoContent}>
            <Text style={styles.infoLabel}>Créé par</Text>
            <Text style={styles.infoValue}>Aya Chenani</Text>
          </View>
        </View>

        <View style={styles.infoRow}>
          <Ionicons name="folder" size={20} color="#FF9500" />
          <View style={styles.infoContent}>
            <Text style={styles.infoLabel}>Catégorie</Text>
            <Text style={styles.infoValue}>{title || 'Non définie'}</Text>
          </View>
        </View>

        <View style={styles.infoRow}>
          <Ionicons name="checkmark-circle" size={20} color="#34C759" />
          <View style={styles.infoContent}>
            <Text style={styles.infoLabel}>Statut</Text>
            <Text style={[styles.infoValue, styles.statusActive]}>Actif</Text>
          </View>
        </View>
      </View>

      {/* Description */}
      <View style={styles.descriptionCard}>
        <Text style={styles.cardTitle}>📝 Description</Text>
        <Text style={styles.description}>
          Ceci est une description détaillée de l'élément sélectionné. 
          Vous pouvez y ajouter toutes les informations pertinentes 
          concernant cet élément spécifique.
        </Text>
      </View>

      {/* Actions */}
      <View style={styles.actionsCard}>
        <Text style={styles.cardTitle}>⚡ Actions rapides</Text>
        
        <TouchableOpacity style={styles.actionButton}>
          <Ionicons name="create" size={20} color="#007AFF" />
          <Text style={styles.actionText}>Modifier</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton}>
          <Ionicons name="share-social" size={20} color="#34C759" />
          <Text style={styles.actionText}>Partager</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton}>
          <Ionicons name="trash" size={20} color="#FF3B30" />
          <Text style={styles.actionText}>Supprimer</Text>
        </TouchableOpacity>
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
    marginBottom: 10,
    alignItems: 'center',
  },
  idBadge: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
    marginBottom: 15,
  },
  idText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 14,
    color: '#999',
  },
  infoCard: {
    backgroundColor: '#fff',
    margin: 10,
    borderRadius: 15,
    padding: 15,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f5f5f5',
  },
  infoContent: {
    marginLeft: 15,
    flex: 1,
  },
  infoLabel: {
    fontSize: 12,
    color: '#999',
    marginBottom: 3,
  },
  infoValue: {
    fontSize: 15,
    color: '#333',
    fontWeight: '600',
  },
  statusActive: {
    color: '#34C759',
  },
  descriptionCard: {
    backgroundColor: '#fff',
    margin: 10,
    borderRadius: 15,
    padding: 15,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  description: {
    fontSize: 14,
    color: '#666',
    lineHeight: 22,
  },
  actionsCard: {
    backgroundColor: '#fff',
    margin: 10,
    borderRadius: 15,
    padding: 15,
    marginBottom: 20,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f5f5f5',
  },
  actionText: {
    fontSize: 16,
    color: '#333',
    marginLeft: 15,
  },
});