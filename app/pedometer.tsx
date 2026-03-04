import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Alert, Dimensions, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { BarChart } from 'react-native-chart-kit';
import { CustomButton } from '../components/CustomButton';
import { useStore } from '../store/useStore';

export default function Pedometer() {
    const { currentSteps, stepHistory, addSteps } = useStore();
    const [manualSteps, setManualSteps] = useState('');
    const TARGET_STEPS = 10000;
    const remainingSteps = TARGET_STEPS - currentSteps;

    const handleWeeklySteps = () => {
        const totalWeekly = stepHistory.reduce((acc, curr) => acc + curr.steps, currentSteps);
        Alert.alert('Haftalık Adımlarım', `Geçmiş kayıtlı adımlarınız + bugünün adımı: ${totalWeekly}`);
    };

    const handleAddSteps = () => {
        const steps = parseInt(manualSteps, 10);
        if (isNaN(steps) || steps <= 0) {
            Alert.alert('Hata', 'Lütfen geçerli bir adım sayısı girin.');
            return;
        }

        const today = new Date().toLocaleDateString('tr-TR');
        addSteps(steps, today);
        setManualSteps('');
        Alert.alert('Başarılı', `${steps} adım başarıyla kayıt edildi!`);
    };

    const renderHistoryItem = ({ item }: { item: { id: string, steps: number, date: string } }) => (
        <View style={styles.historyItem}>
            <View style={styles.historyLeft}>
                <Ionicons name="footsteps" size={24} color="#FF4B4B" style={{ marginRight: 10 }} />
                <Text style={styles.historySteps}>{item.steps} Adım</Text>
            </View>
            <Text style={styles.historyDate}>{item.date}</Text>
        </View>
    );

    return (
        <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }} showsVerticalScrollIndicator={false}>
            <View style={styles.counterContainer}>
                <Text style={styles.counterSub}>BUGÜNÜN ADIMI</Text>
                <Text style={styles.counterText}>{currentSteps.toLocaleString('tr-TR')}</Text>

                {remainingSteps > 0 ? (
                    <Text style={styles.remainingText}>
                        Günlük adım hedefine ulaşmak için <Text style={{ fontWeight: 'bold' }}>{remainingSteps.toLocaleString('tr-TR')}</Text> adımın kaldı. Hareket etmeye devam et!
                    </Text>
                ) : (
                    <Text style={[styles.remainingText, { color: '#4CAF50', fontWeight: 'bold' }]}>
                        Tebrikler! Günlük adım hedefinize ulaştınız. 🏆
                    </Text>
                )}
            </View>

            <View style={styles.inputContainer}>
                <Text style={styles.inputLabel}>Adım Sayısı Ekle:</Text>
                <View style={styles.inputRow}>
                    <TextInput
                        style={styles.input}
                        placeholder="Örn: 2000"
                        keyboardType="numeric"
                        value={manualSteps}
                        onChangeText={setManualSteps}
                    />
                    <CustomButton
                        title="Ekle"
                        onPress={handleAddSteps}
                        variant="primary"
                        style={styles.addButton}
                    />
                </View>
            </View>

            {stepHistory.length > 0 && (
                <View style={{ marginBottom: 20 }}>
                    <Text style={[styles.historyTitle, { textAlign: 'center' }]}>7 Günlük Adım Trendi</Text>
                    <BarChart
                        data={{
                            labels: stepHistory.slice(0, 7).reverse().map(h => h.date.substring(0, 5)),
                            datasets: [{ data: stepHistory.slice(0, 7).reverse().map(h => h.steps) }]
                        }}
                        width={Dimensions.get('window').width - 40}
                        height={200}
                        yAxisLabel=""
                        yAxisSuffix=""
                        chartConfig={{
                            backgroundColor: '#ffffff',
                            backgroundGradientFrom: '#ffffff',
                            backgroundGradientTo: '#ffffff',
                            decimalPlaces: 0, // step count has no decimals
                            color: (opacity = 1) => `rgba(255, 51, 51, ${opacity})`,
                            labelColor: (opacity = 1) => `rgba(100, 100, 100, ${opacity})`,
                            barPercentage: 0.6,
                        }}
                        style={{ marginVertical: 8, borderRadius: 12, borderWidth: 1, borderColor: '#eee' }}
                        showValuesOnTopOfBars={true}
                    />
                </View>
            )}

            <View style={styles.historyContainer}>
                <Text style={styles.historyTitle}>Geçmiş Adımlarım</Text>
                {stepHistory.length === 0 ? (
                    <Text style={styles.emptyText}>Henüz bir adım geçmişiniz yok.</Text>
                ) : (
                    stepHistory.map(item => <React.Fragment key={item.id}>{renderHistoryItem({ item })}</React.Fragment>)
                )}
            </View>

            <CustomButton
                title="Haftalık Adımlarım"
                onPress={handleWeeklySteps}
                variant="primary"
                style={styles.weeklyButton}
            />
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8F9FA',
        padding: 20,
    },
    counterContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 40,
        backgroundColor: '#FAFAFA',
        borderRadius: 20,
        borderWidth: 2,
        borderColor: '#FFDBDB',
        marginBottom: 20,
        elevation: 4,
        shadowColor: '#FF4B4B',
        shadowOpacity: 0.1,
        shadowRadius: 10,
        shadowOffset: { width: 0, height: 4 },
    },
    inputContainer: {
        marginBottom: 25,
        backgroundColor: '#F9F9F9',
        padding: 15,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#EEEEEE',
    },
    inputLabel: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#555',
        marginBottom: 8,
    },
    inputRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    input: {
        flex: 1,
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#DDDDDD',
        borderRadius: 8,
        padding: 12,
        fontSize: 16,
        marginRight: 10,
    },
    addButton: {
        marginVertical: 0,
        paddingVertical: 12,
        paddingHorizontal: 15,
        width: 'auto',
    },
    counterSub: {
        fontSize: 18,
        color: '#888',
        fontWeight: 'bold',
        letterSpacing: 1,
    },
    counterText: {
        fontSize: 54,
        fontWeight: '900',
        color: '#FF4B4B',
        marginTop: 5,
        marginBottom: 10,
    },
    remainingText: {
        fontSize: 14,
        color: '#666',
        textAlign: 'center',
        marginTop: 5,
        paddingHorizontal: 20,
        lineHeight: 20,
    },
    historyContainer: {
        flex: 1,
    },
    historyTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 15,
    },
    historyItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#F7F7F7',
        padding: 18,
        borderRadius: 12,
        marginBottom: 10,
    },
    historyLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    historySteps: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
    },
    historyDate: {
        fontSize: 15,
        color: '#777',
        fontWeight: '600',
    },
    emptyText: {
        textAlign: 'center',
        color: '#999',
        marginTop: 20,
        fontStyle: 'italic',
    },
    weeklyButton: {
        marginTop: 10,
    },
});
