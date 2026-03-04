import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { CustomButton } from '../components/CustomButton';
import { useStore } from '../store/useStore';

const foodGroups = [
    { name: 'Çavdar Unu', cal: 330, sugar: 1.5 },
    { name: 'Yulaf Ezmesi', cal: 389, sugar: 1 },
    { name: 'Bulgur Pilavı', cal: 280, sugar: 0.5 },
    { name: 'Tavuk Göğsü', cal: 165, sugar: 0 },
    { name: 'Balık (Somon)', cal: 208, sugar: 0 },
    { name: 'Balık Havyarı', cal: 264, sugar: 0 },
    { name: 'Yumurta', cal: 72, sugar: 0.2 },
    { name: 'Yoğurt (Ev Yapımı)', cal: 100, sugar: 5 },
    { name: 'Sütlü Tatlılar (Sütlaç)', cal: 300, sugar: 28 },
    { name: 'Elma', cal: 52, sugar: 10 },
    { name: 'Muz', cal: 89, sugar: 12 },
    { name: 'Ceviz / Badem (1 Avuç)', cal: 170, sugar: 1 },
    { name: 'Zeytinyağlı Sebze', cal: 150, sugar: 4 },
    { name: 'Mercimek Çorbası', cal: 120, sugar: 2 }
];

export default function AddFood() {
    const router = useRouter();
    const { addSavedFoods } = useStore();
    const [selectedFoods, setSelectedFoods] = useState<string[]>([]);

    const toggleFood = (food: string) => {
        if (selectedFoods.includes(food)) {
            setSelectedFoods(selectedFoods.filter(f => f !== food));
        } else {
            setSelectedFoods([...selectedFoods, food]);
        }
    };

    const { totalCal, totalSugar } = useMemo(() => {
        let cal = 0;
        let sug = 0;
        selectedFoods.forEach(foodName => {
            const f = foodGroups.find(item => item.name === foodName);
            if (f) {
                cal += f.cal;
                sug += f.sugar;
            }
        });
        return { totalCal: cal, totalSugar: sug };
    }, [selectedFoods]);

    const handleSave = () => {
        if (selectedFoods.length === 0) {
            Alert.alert('Uyarı', 'Lütfen en az bir besin seçiniz.');
            return;
        }

        const today = new Date().toLocaleDateString('tr-TR');
        addSavedFoods(selectedFoods, today);

        let warning = '';
        if (totalSugar > 15) {
            warning = `\n\n⚠️ Dikkat: Seçtiğiniz menünün toplam şekeri çok yüksek (${totalSugar.toFixed(1)}g). Lütfen şeker tüketiminize dikkat edin!`;
        } else if (totalCal > 800) {
            warning = `\n\n⚠️ Dikkat: Seçtiğiniz menünün kalorisi yüksek (${totalCal} kcal). Porsiyon ölçülerine dikkat edin.`;
        }

        Alert.alert(
            'Besinler Kaydedildi',
            `Toplam Kalori: ${totalCal} kcal\nToplam Şeker: ${totalSugar.toFixed(1)}g${warning}`,
            [{
                text: 'Tamam',
                onPress: () => {
                    setSelectedFoods([]);
                    router.push('/saved-foods' as any);
                }
            }]
        );
    };

    const CAL_GOAL = 2000;
    const SUGAR_GOAL = 30;
    const calFill = Math.min((totalCal / CAL_GOAL) * 100, 100);
    const sugarFill = Math.min((totalSugar / SUGAR_GOAL) * 100, 100);
    const sugarColor = totalSugar >= SUGAR_GOAL * 0.8 ? '#FF4B4B' : '#00A8FF';

    return (
        <View style={styles.container}>
            <View style={styles.statsContainer}>
                <Text style={styles.statsTitle}>Seçilen Menü Toplamları</Text>

                {/* Kalori Bar */}
                <View style={styles.statRow}>
                    <View style={styles.statLabelRow}>
                        <Text style={styles.statLabel}>Kalori</Text>
                        <Text style={styles.statValue}>{totalCal} / {CAL_GOAL} kcal</Text>
                    </View>
                    <View style={styles.progressBarBg}>
                        <View style={[styles.progressBarFill, { width: `${calFill}%`, backgroundColor: '#FF8A00' }]} />
                    </View>
                </View>

                {/* Şeker Bar */}
                <View style={styles.statRow}>
                    <View style={styles.statLabelRow}>
                        <Text style={styles.statLabel}>Şeker</Text>
                        <Text style={[styles.statValue, { color: sugarColor }]}>{totalSugar.toFixed(1)} / {SUGAR_GOAL} g</Text>
                    </View>
                    <View style={styles.progressBarBg}>
                        <View style={[styles.progressBarFill, { width: `${sugarFill}%`, backgroundColor: sugarColor }]} />
                    </View>
                </View>
            </View>

            <ScrollView style={styles.listContainer}>
                {foodGroups.map((food, index) => {
                    const isSelected = selectedFoods.includes(food.name);
                    return (
                        <TouchableOpacity
                            key={index}
                            style={[styles.foodItem, isSelected && styles.foodItemSelected]}
                            onPress={() => toggleFood(food.name)}
                            activeOpacity={0.7}
                        >
                            <View style={{ flex: 1 }}>
                                <Text style={[styles.foodText, isSelected && styles.foodTextSelected]}>
                                    {food.name}
                                </Text>
                                <Text style={styles.macroText}>
                                    {food.cal} kcal  |  {food.sugar}g Şeker
                                </Text>
                            </View>
                            {isSelected && (
                                <Ionicons name="checkmark-circle" size={24} color="#FF4B4B" />
                            )}
                        </TouchableOpacity>
                    );
                })}
            </ScrollView>

            <View style={styles.footerContainer}>
                <CustomButton
                    title="Kaydet"
                    onPress={handleSave}
                    variant="primary"
                />
                <View style={{ marginTop: 15 }}>
                    <CustomButton
                        title="Eklenen Besinleri Gör"
                        onPress={() => router.push('/saved-foods' as any)}
                        variant="secondary"
                    />
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8F9FA',
    },
    statsContainer: {
        backgroundColor: '#FFFFFF',
        padding: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#EEEEEE',
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 5,
        zIndex: 10,
    },
    statsTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 15,
        textAlign: 'center',
    },
    statRow: {
        marginBottom: 12,
    },
    statLabelRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 6,
    },
    statLabel: {
        fontSize: 14,
        fontWeight: '600',
        color: '#666',
    },
    statValue: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#333',
    },
    progressBarBg: {
        height: 10,
        backgroundColor: '#EEEEEE',
        borderRadius: 5,
        overflow: 'hidden',
    },
    progressBarFill: {
        height: '100%',
        borderRadius: 5,
    },
    listContainer: {
        padding: 15,
    },
    foodItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        padding: 18,
        borderRadius: 10,
        marginBottom: 10,
        borderWidth: 1,
        borderColor: '#EAEAEA',
    },
    foodItemSelected: {
        borderColor: '#FF4B4B',
        backgroundColor: '#FFF0F0',
    },
    foodText: {
        fontSize: 16,
        color: '#444',
        fontWeight: '500',
    },
    foodTextSelected: {
        color: '#FF4B4B',
        fontWeight: 'bold',
    },
    macroText: {
        fontSize: 13,
        color: '#888',
        marginTop: 4,
    },
    footerContainer: {
        padding: 20,
        backgroundColor: '#FFFFFF',
        borderTopWidth: 1,
        borderTopColor: '#EEEEEE',
    }
});
