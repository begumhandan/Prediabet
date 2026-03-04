import { Ionicons } from '@expo/vector-icons';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useStore } from '../store/useStore';

export default function SavedFoods() {
    const { savedFoods } = useStore();

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.content}>
            {savedFoods.length === 0 ? (
                <View style={styles.emptyContainer}>
                    <Ionicons name="basket-outline" size={60} color="#CCCCCC" />
                    <Text style={styles.emptyText}>Henüz kaydedilmiş bir besininiz bulunmuyor.</Text>
                </View>
            ) : (
                savedFoods.map((record) => (
                    <View key={record.id} style={styles.card}>
                        <View style={styles.cardHeader}>
                            <Ionicons name="calendar-outline" size={20} color="#FF4B4B" />
                            <Text style={styles.dateText}>{record.date}</Text>
                        </View>
                        <View style={styles.foodsContainer}>
                            {record.foods.map((food, idx) => (
                                <Text key={idx} style={styles.foodItem}>
                                    • {food}
                                </Text>
                            ))}
                        </View>
                    </View>
                ))
            )}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F5F5',
    },
    content: {
        padding: 20,
        paddingBottom: 40,
    },
    emptyContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 100,
    },
    emptyText: {
        color: '#888',
        fontSize: 16,
        marginTop: 15,
        textAlign: 'center',
    },
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 18,
        marginBottom: 15,
        borderWidth: 1,
        borderColor: '#EEEEEE',
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
    },
    cardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#F0F0F0',
        paddingBottom: 8,
    },
    dateText: {
        fontSize: 15,
        fontWeight: 'bold',
        color: '#444',
        marginLeft: 8,
    },
    foodsContainer: {
        marginTop: 5,
    },
    foodItem: {
        fontSize: 15,
        color: '#555',
        marginBottom: 5,
        lineHeight: 22,
    }
});
