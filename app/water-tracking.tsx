import { Ionicons } from '@expo/vector-icons';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { CustomButton } from '../components/CustomButton';
import { useStore } from '../store/useStore';

export default function WaterTracker() {
    const { waterCups, updateWater, waterHistory, saveWaterToHistory } = useStore();
    const targetCups = 8;

    const handleIncrement = () => {
        if (waterCups < targetCups) {
            updateWater(waterCups + 1);
        } else {
            // allows overachieving
            updateWater(waterCups + 1);
        }
    };

    const handleDecrement = () => {
        if (waterCups > 0) {
            updateWater(waterCups - 1);
        }
    };

    const handleSave = () => {
        if (waterCups === 0) return;

        const today = new Date().toLocaleDateString('tr-TR');
        const existingRecord = waterHistory.find(r => r.date === today);
        const previousCups = existingRecord ? existingRecord.cups : 0;

        const newTotal = previousCups + waterCups;

        saveWaterToHistory(newTotal, today);
        updateWater(0); // Reset after saving
    };

    const todayString = new Date().toLocaleDateString('tr-TR');
    const todaySavedCups = waterHistory.find(r => r.date === todayString)?.cups || 0;
    const liveTotal = todaySavedCups + waterCups;
    const remainingCups = targetCups - liveTotal;

    const statusText = remainingCups > 0
        ? `Günlük hedefine ulaşmak için ${remainingCups} bardak daha su içmelisin!`
        : `Tebrikler, hedefe ulaştın! 💧`;
    const statusColor = remainingCups > 0 ? '#FF8A00' : '#4CAF50';

    const fillPercentage = Math.min((waterCups / targetCups) * 100, 100);

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.content}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Günlük Su Tüketimi</Text>
                <Text style={styles.headerSubtitle}>Hedef: {targetCups} Bardak (2 Litre)</Text>
                <Text style={[styles.statusText, { color: statusColor }]}>{statusText}</Text>
            </View>

            {/* BIG WATER CUP */}
            <View style={styles.glassContainer}>
                <View style={styles.glass}>
                    <View style={[styles.waterFill, { height: `${fillPercentage}%` }]} />
                    <View style={styles.glassOverlay}>
                        <Text style={styles.cupsText}>{waterCups} / {targetCups}</Text>
                        <Text style={styles.cupsLabel}>Bardak</Text>
                    </View>
                </View>
            </View>

            {/* CONTROLS */}
            <View style={styles.controlsRow}>
                <TouchableOpacity onPress={handleDecrement} style={[styles.controlButton, styles.minusButton]}>
                    <Ionicons name="remove" size={40} color="#FFFFFF" />
                </TouchableOpacity>

                <TouchableOpacity onPress={handleIncrement} style={[styles.controlButton, styles.plusButton]}>
                    <Ionicons name="add" size={40} color="#FFFFFF" />
                </TouchableOpacity>
            </View>

            <View style={{ width: '100%', marginTop: 25 }}>
                <CustomButton
                    title="Günlüğe Ekle"
                    onPress={handleSave}
                    variant="primary"
                />
            </View>

            {/* HISTORY */}
            <View style={styles.historyContainer}>
                <Text style={styles.historyTitle}>Geçmiş Günler</Text>
                {waterHistory.length === 0 ? (
                    <Text style={styles.emptyText}>Henüz kayıt bulunmamaktadır.</Text>
                ) : (
                    waterHistory.map((record) => (
                        <View key={record.id} style={styles.historyRow}>
                            <View style={styles.historyLeft}>
                                <Ionicons name="water-outline" size={24} color="#00A8FF" />
                                <Text style={styles.historyDate}>{record.date}</Text>
                            </View>
                            <Text style={styles.historyVal}>{record.cups} Bardak</Text>
                        </View>
                    ))
                )}
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8F9FA',
    },
    content: {
        padding: 20,
        alignItems: 'center',
        paddingBottom: 40,
    },
    header: {
        marginTop: 10,
        marginBottom: 30,
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#333333',
    },
    headerSubtitle: {
        fontSize: 16,
        color: '#666666',
        marginTop: 5,
    },
    statusText: {
        fontSize: 14,
        fontWeight: 'bold',
        textAlign: 'center',
        marginTop: 10,
        paddingHorizontal: 20,
        lineHeight: 20,
    },
    glassContainer: {
        marginVertical: 20,
        alignItems: 'center',
        justifyContent: 'center',
    },
    glass: {
        width: 150,
        height: 220,
        borderWidth: 4,
        borderColor: '#E0E0E0',
        borderRadius: 20,
        borderTopLeftRadius: 5,
        borderTopRightRadius: 5,
        backgroundColor: '#FAFAFA',
        justifyContent: 'flex-end',
        overflow: 'hidden',
    },
    waterFill: {
        backgroundColor: '#00A8FF',
        width: '100%',
        position: 'absolute',
        bottom: 0,
        opacity: 0.8,
    },
    glassOverlay: {
        ...StyleSheet.absoluteFillObject,
        justifyContent: 'center',
        alignItems: 'center',
    },
    cupsText: {
        fontSize: 32,
        fontWeight: '900',
        color: '#333333',
        textShadowColor: 'rgba(255, 255, 255, 0.8)',
        textShadowOffset: { width: 1, height: 1 },
        textShadowRadius: 3,
    },
    cupsLabel: {
        fontSize: 18,
        fontWeight: '600',
        color: '#333333',
        marginTop: -5,
        textShadowColor: 'rgba(255, 255, 255, 0.8)',
        textShadowOffset: { width: 1, height: 1 },
        textShadowRadius: 3,
    },
    controlsRow: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 20,
        width: '100%',
        gap: 30,
    },
    controlButton: {
        width: 70,
        height: 70,
        borderRadius: 35,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
    },
    minusButton: {
        backgroundColor: '#CCCCCC',
    },
    plusButton: {
        backgroundColor: '#FF4B4B',
    },
    historyContainer: {
        width: '100%',
        marginTop: 50,
        backgroundColor: '#F7F7F7',
        padding: 20,
        borderRadius: 15,
    },
    historyTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 15,
    },
    emptyText: {
        color: '#888',
        fontStyle: 'italic',
    },
    historyRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        padding: 15,
        borderRadius: 10,
        marginBottom: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 1,
    },
    historyLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    historyDate: {
        fontSize: 16,
        fontWeight: '600',
        color: '#444',
        marginLeft: 10,
    },
    historyVal: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#FF4B4B',
    }
});
