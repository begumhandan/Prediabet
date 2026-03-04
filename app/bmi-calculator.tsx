import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Alert, Dimensions, FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { CustomButton } from '../components/CustomButton';
import { useStore } from '../store/useStore';

export default function BmiCalculator() {
    const { bmiHistory, addBmi, deleteBmi } = useStore();
    const [weight, setWeight] = useState('');
    const [height, setHeight] = useState('');
    const [bmiResult, setBmiResult] = useState<string | null>(null);

    const calculateBmi = () => {
        const w = parseFloat(weight);
        const h = parseFloat(height);

        if (isNaN(w) || isNaN(h) || w <= 0 || h <= 0) {
            Alert.alert('Hata', 'Lütfen geçerli kilo ve boy değerleri girin.');
            return;
        }

        const heightInMeters = h > 3 ? h / 100 : h; // Handles cm input instead of meters
        const computedBmi = w / (heightInMeters * heightInMeters);
        const roundedBmi = parseFloat(computedBmi.toFixed(1));

        setBmiResult(roundedBmi.toString());

        const today = new Date().toLocaleDateString('tr-TR');
        addBmi(roundedBmi, today);
    };

    const getBmiCategory = (bmi: number) => {
        if (bmi < 18.5) return 'Zayıf';
        if (bmi < 25) return 'Normal';
        if (bmi < 30) return 'Fazla Kilolu';
        return 'Obez';
    };

    const renderHistoryItem = ({ item }: { item: { id: string, bmi: number, date: string } }) => (
        <View style={styles.historyItem}>
            <View style={styles.historyInfo}>
                <Text style={styles.historyBmi}>{item.bmi} BKİ</Text>
                <Text style={styles.historyCat}>- {getBmiCategory(item.bmi)}</Text>
            </View>
            <Text style={styles.historyDate}>{item.date}</Text>
            <TouchableOpacity onPress={() => deleteBmi(item.id)} style={styles.deleteBtn}>
                <Ionicons name="trash-outline" size={24} color="#FF4B4B" />
            </TouchableOpacity>
        </View>
    );

    return (
        <View style={styles.container}>
            <View style={styles.card}>
                <Text style={styles.label}>Kilonuzu Giriniz (kg)</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Örn: 75"
                    keyboardType="numeric"
                    value={weight}
                    onChangeText={setWeight}
                />

                <Text style={styles.label}>Boyunuzu Giriniz (m veya cm)</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Örn: 1.75 veya 175"
                    keyboardType="numeric"
                    value={height}
                    onChangeText={setHeight}
                />

                {bmiResult && (
                    <View style={styles.resultContainer}>
                        <Text style={styles.resultText}>BKİ Değeri: <Text style={styles.resultValue}>{bmiResult}</Text></Text>
                        <Text style={styles.resultCat}>{getBmiCategory(parseFloat(bmiResult))}</Text>
                    </View>
                )}

                <CustomButton title="Hesapla" onPress={calculateBmi} variant="primary" />
            </View>

            {bmiHistory.length > 0 && (
                <View style={{ marginBottom: 20, alignItems: 'center' }}>
                    <Text style={styles.historyTitle}>BKİ Trendi</Text>
                    <LineChart
                        data={{
                            labels: bmiHistory.slice(0, 6).reverse().map(h => h.date.substring(0, 5)),
                            datasets: [{ data: bmiHistory.slice(0, 6).reverse().map(h => h.bmi) }]
                        }}
                        width={Dimensions.get('window').width - 30}
                        height={220}
                        yAxisLabel=""
                        yAxisSuffix=""
                        chartConfig={{
                            backgroundColor: '#ffffff',
                            backgroundGradientFrom: '#ffffff',
                            backgroundGradientTo: '#ffffff',
                            decimalPlaces: 1,
                            color: (opacity = 1) => `rgba(255, 51, 51, ${opacity})`,
                            labelColor: (opacity = 1) => `rgba(51, 51, 51, ${opacity})`,
                            style: { borderRadius: 12 },
                            propsForDots: { r: '5', strokeWidth: '2', stroke: '#FF4B4B' }
                        }}
                        bezier
                        style={{ marginVertical: 8, borderRadius: 12, borderWidth: 1, borderColor: '#eee' }}
                    />
                </View>
            )}

            <Text style={styles.historyTitle}>Geçmiş Hesaplamalar</Text>
            <FlatList
                data={bmiHistory}
                keyExtractor={(item) => item.id}
                renderItem={renderHistoryItem}
                contentContainerStyle={{ paddingBottom: 20 }}
                ListEmptyComponent={<Text style={styles.emptyText}>Henüz geçmiş bir hesaplama bulunmuyor.</Text>}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F5F5',
        padding: 15,
    },
    card: {
        backgroundColor: '#FFFFFF',
        padding: 20,
        borderRadius: 12,
        elevation: 3,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 5,
        shadowOffset: { width: 0, height: 2 },
        marginBottom: 20,
    },
    label: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#555',
        marginBottom: 5,
        marginTop: 10,
    },
    input: {
        backgroundColor: '#F9F9F9',
        borderWidth: 1,
        borderColor: '#EAEAEA',
        borderRadius: 8,
        padding: 12,
        fontSize: 16,
        color: '#333',
    },
    resultContainer: {
        alignItems: 'center',
        marginVertical: 15,
        padding: 15,
        backgroundColor: '#FFE5E5',
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#FFCCCC',
    },
    resultText: {
        fontSize: 18,
        color: '#333',
        fontWeight: '500',
    },
    resultValue: {
        fontSize: 24,
        fontWeight: '900',
        color: '#FF4B4B',
    },
    resultCat: {
        fontSize: 16,
        color: '#555',
        marginTop: 5,
        fontWeight: 'bold',
    },
    historyTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 10,
        paddingHorizontal: 5,
    },
    historyItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        padding: 15,
        borderRadius: 8,
        marginBottom: 10,
        elevation: 1,
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowOffset: { width: 0, height: 1 },
    },
    historyInfo: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
    },
    historyBmi: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
    },
    historyCat: {
        fontSize: 14,
        color: '#888',
        marginLeft: 5,
    },
    historyDate: {
        fontSize: 14,
        color: '#666',
        marginRight: 15,
    },
    deleteBtn: {
        padding: 5,
    },
    emptyText: {
        textAlign: 'center',
        color: '#999',
        marginTop: 20,
    },
});
