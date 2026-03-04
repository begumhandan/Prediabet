import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { CustomButton } from '../components/CustomButton';
import { useStore } from '../store/useStore';

const QUESTIONS = [
    {
        id: 'q1',
        title: '1. Uygulamayı kullanmaya başladıktan sonra porsiyonlarınızı küçülttünüz mü?',
        options: [{ text: 'Evet', score: 3 }, { text: 'Kısmen', score: 1 }, { text: 'Hayır', score: 0 }]
    },
    {
        id: 'q2',
        title: '2. Haftalık fiziksel aktivite (egzersiz) süreniz arttı mı?',
        options: [{ text: 'Evet arttı', score: 3 }, { text: 'Aynı kaldı', score: 1 }, { text: 'Azaldı', score: 0 }]
    },
    {
        id: 'q3',
        title: '3. Tatlı krizlerinizi kontrol altına alabiliyor musunuz?',
        options: [{ text: 'Çok daha iyi', score: 3 }, { text: 'Biraz daha iyi', score: 1 }, { text: 'Değişmedi', score: 0 }]
    },
    {
        id: 'q4',
        title: '4. Su tüketim hedeflerinize ulaşıyor musunuz?',
        options: [{ text: 'Genellikle', score: 3 }, { text: 'Bazen', score: 1 }, { text: 'Nadiren', score: 0 }]
    }
];

export default function PostTests() {
    const router = useRouter();
    const { addPostTestScore } = useStore();
    const [answers, setAnswers] = useState<Record<string, string>>({});

    const handleSelect = (questionId: string, optionText: string) => {
        setAnswers({ ...answers, [questionId]: optionText });
    };

    const handleSave = () => {
        if (Object.keys(answers).length < QUESTIONS.length) {
            Alert.alert('Eksik Yanıt', 'Lütfen tüm soruları yanıtlayınız.');
            return;
        }

        let score = 0;
        QUESTIONS.forEach((q) => {
            const selectedOpt = q.options.find(o => o.text === answers[q.id]);
            if (selectedOpt) score += selectedOpt.score;
        });

        const today = new Date().toLocaleDateString('tr-TR');
        addPostTestScore(score, today);

        Alert.alert(
            'Başarılı',
            'Test sonucunuz başarıyla Gelişim Raporunuza eklendi!',
            [{
                text: 'Raporu Gör',
                onPress: () => router.replace('/progress-report' as any)
            }]
        );
    };

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.content}>
            <View style={styles.headerContainer}>
                <Text style={styles.headerTitle}>Yaşam Tarzı ve Gelişim Değerlendirme Anketi</Text>
                <Text style={styles.headerSubtitle}>Lütfen aşağıdaki soruları dürüstlükle yanıtlayarak uygulamanın size olan etkisini değerlendirin.</Text>
            </View>

            {QUESTIONS.map((q) => (
                <View key={q.id} style={styles.card}>
                    <Text style={styles.questionText}>{q.title}</Text>
                    <View style={styles.optionsContainer}>
                        {q.options.map((opt) => {
                            const isSelected = answers[q.id] === opt.text;
                            return (
                                <TouchableOpacity
                                    key={opt.text}
                                    style={[styles.optionBtn, isSelected && styles.optionBtnSelected]}
                                    onPress={() => handleSelect(q.id, opt.text)}
                                    activeOpacity={0.8}
                                >
                                    <View style={[styles.radioOuter, isSelected && styles.radioOuterSelected]}>
                                        {isSelected && <View style={styles.radioInner} />}
                                    </View>
                                    <Text style={[styles.optionText, isSelected && styles.optionTextSelected]}>
                                        {opt.text}
                                    </Text>
                                </TouchableOpacity>
                            );
                        })}
                    </View>
                </View>
            ))}

            <View style={styles.footer}>
                <CustomButton
                    title="Sonuçları Kaydet"
                    onPress={handleSave}
                    variant="primary"
                />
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
        paddingBottom: 40,
    },
    headerContainer: {
        marginBottom: 25,
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 22,
        fontWeight: '900',
        color: '#FF4B4B',
        textAlign: 'center',
        marginBottom: 10,
    },
    headerSubtitle: {
        fontSize: 15,
        color: '#666',
        textAlign: 'center',
        lineHeight: 22,
    },
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        padding: 20,
        marginBottom: 20,
        elevation: 4,
        shadowColor: 'rgba(0, 0, 0, 0.1)',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 1,
        shadowRadius: 10,
    },
    questionText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 15,
        lineHeight: 24,
    },
    optionsContainer: {
        gap: 10,
    },
    optionBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FBFBFB',
        padding: 15,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#EEEEEE',
    },
    optionBtnSelected: {
        backgroundColor: '#FFF0F0',
        borderColor: '#FF4B4B',
    },
    radioOuter: {
        width: 22,
        height: 22,
        borderRadius: 11,
        borderWidth: 2,
        borderColor: '#CCCCCC',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
    },
    radioOuterSelected: {
        borderColor: '#FF4B4B',
    },
    radioInner: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: '#FF4B4B',
    },
    optionText: {
        fontSize: 16,
        color: '#555',
    },
    optionTextSelected: {
        color: '#FF4B4B',
        fontWeight: 'bold',
    },
    footer: {
        marginTop: 10,
    }
});
