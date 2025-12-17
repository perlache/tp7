import { View, Text, StyleSheet } from "react-native";
import { useRoute } from "@react-navigation/native";

export default function TodoDetailsScreen() {
    const route = useRoute();
    const { id, title } = route.params || {};

    return (
        <View style={styles.container}>
            <View style={styles.card}>
                <Text style={styles.title}>{title || "Tâche sans titre"}</Text>
                
                <View style={styles.detailsContainer}>
                    <Text style={styles.detailLabel}>ID de la tâche :</Text>
                    <Text style={styles.detailValue}>{id || "N/A"}</Text>
                </View>
                
                <View style={styles.detailsContainer}>
                    <Text style={styles.detailLabel}>Statut :</Text>
                    <Text style={[styles.detailValue, styles.status]}>En attente</Text>
                </View>
                
                <View style={styles.detailsContainer}>
                    <Text style={styles.detailLabel}>Date de création :</Text>
                    <Text style={styles.detailValue}>Aujourd'hui</Text>
                </View>
                
                <Text style={styles.description}>
                    Cette tâche a été créée pour démontrer la navigation entre les écrans dans React Native.
                </Text>
            </View>
            
            <View style={styles.actionsContainer}>
                <Text style={styles.actionText}>Actions disponibles :</Text>
                <Text style={styles.actionItem}>• Marquer comme terminée</Text>
                <Text style={styles.actionItem}>• Modifier la tâche</Text>
                <Text style={styles.actionItem}>• Supprimer la tâche</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
        padding: 20,
    },
    card: {
        backgroundColor: 'white',
        borderRadius: 12,
        padding: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 5,
        marginBottom: 20,
    },
    title: {
        fontSize: 28,
        fontWeight: '700',
        color: '#2c3e50',
        marginBottom: 20,
        textAlign: 'center',
    },
    detailsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#ecf0f1',
    },
    detailLabel: {
        fontSize: 16,
        color: '#7f8c8d',
        fontWeight: '500',
    },
    detailValue: {
        fontSize: 16,
        color: '#2c3e50',
        fontWeight: '600',
    },
    status: {
        color: '#e74c3c',
        backgroundColor: '#fadbd8',
        paddingHorizontal: 10,
        paddingVertical: 3,
        borderRadius: 15,
    },
    description: {
        fontSize: 14,
        color: '#666',
        lineHeight: 22,
        marginTop: 20,
        fontStyle: 'italic',
        textAlign: 'center',
    },
    actionsContainer: {
        backgroundColor: 'white',
        borderRadius: 12,
        padding: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    actionText: {
        fontSize: 18,
        fontWeight: '600',
        color: '#2c3e50',
        marginBottom: 15,
    },
    actionItem: {
        fontSize: 16,
        color: '#34495e',
        marginBottom: 10,
        paddingLeft: 10,
    },
});