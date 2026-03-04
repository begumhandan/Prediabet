import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { CustomButton } from '../components/CustomButton';

type Option = { label: string; score: number };
type Question = { title: string; options: Option[] };

const surveyData: Question[] = [
    {
        title: '1. Yaşınız',
        options: [
            { label: '< 45 yaş', score: 0 },
            { label: '45 - 54 yaş', score: 2 },
            { label: '55 - 64 yaş', score: 3 },
            { label: '> 64 yaş', score: 4 }
        ]
    },
    {
        title: '2. Beden Kitle İndeksi (BKİ)',
        options: [
            { label: '< 25 kg/m²', score: 0 },
            { label: '25 - 30 kg/m²', score: 1 },
            { label: '> 30 kg/m²', score: 3 }
        ]
    },
    {
        title: '3. Bel Çevresi (Kadın / Erkek)',
        options: [
            { label: '< 80 cm / < 94 cm', score: 0 },
            { label: '80 - 88 cm / 94 - 102 cm', score: 3 },
            { label: '> 88 cm / > 102 cm', score: 4 }
        ]
    },
    {
        title: '4. Fiziksel Aktivite',
        options: [
            { label: 'Hergün en az 30 dk fiziksel aktivite', score: 0 },
            { label: 'Hayır', score: 2 }
        ]
    },
    {
        title: '5. Sebze / Meyve Tüketimi',
        options: [
            { label: 'Her gün', score: 0 },
            { label: 'Her gün değil', score: 1 }
        ]
    },
    {
        title: '6. Yüksek Tansiyon',
        options: [
            { label: 'Hayır', score: 0 },
            { label: 'Evet (Düzenli tansiyon ilacı kullanımı)', score: 2 }
        ]
    },
    {
        title: '7. Kan Şekeri Yüksekliği',
        options: [
            { label: 'Hayır', score: 0 },
            { label: 'Evet (Örn. hamilelikte açlık vb.)', score: 5 }
        ]
    },
    {
        title: '8. Ailede Diyabet',
        options: [
            { label: 'Hayır', score: 0 },
            { label: 'Evet (Büyükanne/büyükbaba, teyze, amca vs.)', score: 3 },
            { label: 'Evet (Anne, baba veya kardeş)', score: 5 }
        ]
    }
];

export default function Survey() {
    const [answers, setAnswers] = useState<Record<number, number>>({});

    const handleSelect = (questionIndex: number, score: number) => {
        setAnswers(prev => ({ ...prev, [questionIndex]: score }));
    };

    const handleSave = () => {
        if (Object.keys(answers).length < surveyData.length) {
            Alert.alert('Eksik Bilgi', 'Lütfen tüm soruları yanıtlayın.');
            return;
        }

        const totalScore = Object.values(answers).reduce((sum, current) => sum + current, 0);

        let riskLevel = '';
        let message = '';

        if (totalScore < 7) {
            riskLevel = 'Düşük Risk';
            message = 'Önümüzdeki 10 yıl içinde diyabet gelişme riski düşüktür.';
        } else if (totalScore < 12) {
            riskLevel = 'Hafif Yükselmiş Risk';
            message = 'Riskiniz hafif yüksektir. Beslenme ve egzersize dikkat ediniz.';
        } else if (totalScore < 15) {
            riskLevel = 'Orta Risk';
            message = 'Riskiniz orta düzeyde. Bir uzmana görünmeniz faydalı olabilir.';
        } else if (totalScore < 21) {
            riskLevel = 'Yüksek Risk';
            message = 'Riskiniz yüksek. En kısa zamanda uzman doktor kontrolü önerilir.';
        } else {
            riskLevel = 'Çok Yüksek Risk';
            message = 'Çok yüksek risk! Lütfen acilen bir uzmana başvurun.';
        }

        Alert.alert(
            riskLevel,
            `Toplam Puanınız: ${totalScore}\n\n${message}`,
            [{ text: 'Tamam', onPress: () => setAnswers({}) }]
        );
    };

    return (
        <View style={styles.container}>
            <Text style={styles.mainTitle}>FİNLANDİYA TİP-2 DİYABET RİSK ANKETİ (FINDRISK)</Text>

            <ScrollView style={styles.scrollContainer} contentContainerStyle={styles.scrollContent}>
                {surveyData.map((q, qIndex) => (
                    <View key={qIndex} style={styles.questionCard}>
                        <Text style={styles.qTitle}>{q.title}</Text>

                        {q.options.map((option, oIndex) => {
                            const isSelected = answers[qIndex] === option.score;
                            return (
                                <TouchableOpacity
                                    key={oIndex}
                                    style={[styles.optionRow, isSelected && styles.optionRowSelected]}
                                    onPress={() => handleSelect(qIndex, option.score)}
                                    activeOpacity={0.8}
                                >
                                    <View style={styles.optionLeft}>
                                        <Ionicons
                                            name={isSelected ? "radio-button-on" : "radio-button-off"}
                                            size={24}
                                            color={isSelected ? "#FF4B4B" : "#AAAAAA"}
                                        />
                                        <Text style={[styles.optionLabel, isSelected && styles.optionLabelSelected]}>
                                            {option.label}
                                        </Text>
                                    </View>
                                    <Text style={[styles.scoreText, isSelected && styles.scoreTextSelected]}>
                                        ({option.score} Puan)
                                    </Text>
                                </TouchableOpacity>
                            )
                        })}
                    </View>
                ))}
            </ScrollView>

            <View style={styles.footerContainer}>
                <CustomButton title="Kaydet ve Sonucu Gör" onPress={handleSave} variant="primary" />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8F9FA',
    },
    mainTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
        padding: 15,
        backgroundColor: '#FFFFFF',
        borderBottomWidth: 1,
        borderBottomColor: '#EEEEEE',
        textAlign: 'center',
        lineHeight: 22,
    },
    scrollContainer: {
        flex: 1,
    },
    scrollContent: {
        padding: 15,
    },
    questionCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 15,
        marginBottom: 15,
        borderWidth: 1,
        borderColor: '#EAEAEA',
        elevation: 2,
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowRadius: 5,
        shadowOffset: { width: 0, height: 2 },
    },
    qTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#FF4B4B',
        marginBottom: 15,
    },
    optionRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 12,
        paddingHorizontal: 10,
        borderRadius: 8,
        backgroundColor: '#F9F9F9',
        marginBottom: 8,
    },
    optionRowSelected: {
        backgroundColor: '#FFF0F0',
        borderColor: '#FFCCCC',
        borderWidth: 1,
    },
    optionLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    optionLabel: {
        fontSize: 15,
        color: '#555',
        marginLeft: 10,
        flexShrink: 1,
    },
    optionLabelSelected: {
        color: '#FF4B4B',
        fontWeight: 'bold',
    },
    scoreText: {
        fontSize: 14,
        color: '#999',
        fontWeight: '500',
        marginLeft: 10,
    },
    scoreTextSelected: {
        color: '#FF4B4B',
        fontWeight: 'bold',
    },
    footerContainer: {
        padding: 20,
        backgroundColor: '#FFFFFF',
        borderTopWidth: 1,
        borderTopColor: '#EEEEEE',
    }
});
