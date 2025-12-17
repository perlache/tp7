import { useState, useEffect, useContext } from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";
import AppBar from "../components/AppBar"; // Pour l'exercice AppBar

export default function TodoListScreen() {
    const [todos, setTodos] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigation = useNavigation();

    useEffect(() => {
        console.log("Chargement des tâches...");

        // Simulation d'un appel API avec setTimeout
        setTimeout(() => {
            setTodos([
                { id: 1, title: "Faire les courses" },
                { id: 2, title: "Sortir le chien" },
                { id: 3, title: "Coder une app RN" },
                { id: 4, title: "Apprendre React Native" },
                { id: 5, title: "Faire du sport" },
            ]);
            setLoading(false);
        }, 1000);
    }, []); // Le tableau vide [] signifie que useEffect s'exécute une seule fois au montage

    const navigateToDetails = (item) => {
        navigation.navigate("Details", {
            id: item.id,
            title: item.title
        });
    };

    if (loading) {
        return (
            <View style={styles.loadingContainer}>
                <Text style={styles.loadingText}>Chargement...</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            {/* AppBar pour l'exercice */}
            <AppBar title="Mes tâches" />
            
            {/* Liste des tâches */}
            <FlatList
                data={todos}
                keyExtractor={(item) => item.id.toString()}
                contentContainerStyle={styles.listContainer}
                renderItem={({ item }) => (
                    <TouchableOpacity
                        style={styles.todoItem}
                        onPress={() => navigateToDetails(item)}
                    >
                        <Text style={styles.todoTitle}>{item.title}</Text>
                        <Text style={styles.todoId}>ID: {item.id}</Text>
                    </TouchableOpacity>
                )}
                ListEmptyComponent={
                    <Text style={styles.emptyText}>Aucune tâche disponible</Text>
                }
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    loadingContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: '#f5f5f5',
    },
    loadingText: {
        fontSize: 20,
        color: '#666',
    },
    listContainer: {
        padding: 20,
    },
    todoItem: {
        backgroundColor: 'white',
        padding: 15,
        borderRadius: 8,
        marginBottom: 10,
        borderWidth: 1,
        borderColor: '#e0e0e0',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    todoTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#333',
        marginBottom: 5,
    },
    todoId: {
        fontSize: 14,
        color: '#666',
    },
    emptyText: {
        textAlign: 'center',
        fontSize: 16,
        color: '#999',
        marginTop: 50,
    },
});