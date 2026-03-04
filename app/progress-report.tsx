import { useRouter } from 'expo-router';
import { Dimensions, ScrollView, StyleSheet, Text, View } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { CustomButton } from '../components/CustomButton';
import { useStore } from '../store/useStore';

export default function ProgressReport() {
    const router = useRouter();
    const { postTestHistory } = useStore();

    // The store retains items in reverse chronological order (newest first). 
    // We reverse it back for chronological plotting.
    const chronologicalHistory = [...postTestHistory].reverse();

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.content}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Gelişim Raporum</Text>
                <Text style={styles.headerSubtitle}>
                    Farklı günlerde doldurduğunuz 'Son Testler' puanlarınızın zaman içindeki değişimi bu grafikte yer almaktadır.
                </Text>
            </View>

            {chronologicalHistory.length === 0 ? (
                <View style={styles.emptyContainer}>
                    <Text style={styles.emptyText}>Henüz hesabınıza işlenmiş bir Son Test (Gelişim Anketi) puanı bulunmuyor.</Text>
                    <Text style={styles.emptySubText}>Ana menüden "Son Testler"i çözerek gelişiminizi takip etmeye başlayabilirsiniz.</Text>
                    <CustomButton
                        title="Son Testleri Çöz"
                        onPress={() => router.push('/post-tests' as any)}
                        variant="primary"
                        style={{ marginTop: 20, width: '100%' }}
                    />
                </View>
            ) : (
                <View style={styles.chartContainer}>
                    <LineChart
                        data={{
                            labels: chronologicalHistory.map(record => record.date.substring(0, 5)), // "dd.MM" format if "dd.MM.yyyy"
                            datasets: [{
                                data: chronologicalHistory.map(record => record.score)
                            }]
                        }}
                        width={Dimensions.get('window').width - 40}
                        height={240}
                        yAxisLabel=""
                        yAxisSuffix="p"
                        chartConfig={{
                            backgroundColor: '#FFFFFF',
                            backgroundGradientFrom: '#FFFFFF',
                            backgroundGradientTo: '#FFFFFF',
                            decimalPlaces: 0,
                            color: (opacity = 1) => `rgba(255, 75, 75, ${opacity})`,
                            labelColor: (opacity = 1) => `rgba(51, 51, 51, ${opacity})`,
                            propsForDots: {
                                r: '6',
                                strokeWidth: '2',
                                stroke: '#FF4B4B',
                            },
                        }}
                        bezier
                        style={styles.chart}
                    />

                    <View style={styles.motivationBox}>
                        <Text style={styles.motivationTitle}>Değerlendirme</Text>
                        <Text style={styles.motivationText}>
                            {chronologicalHistory.length > 1
                                ? chronologicalHistory[chronologicalHistory.length - 1].score >= chronologicalHistory[chronologicalHistory.length - 2].score
                                    ? 'Harika! Bir önceki testinize göre gelişim göstermiş veya dengenizi korumuşsunuz. Kararlılığınıza devam edin.'
                                    : 'Son puanınızda hafif bir düşüş var. Ama endişe etmeyin, yeni kararlar alarak hemen toparlayabilirsiniz.'
                                : 'İlk test sonucunuz başarıyla kaydedildi! Daha çok veri eklendikçe grafiğinizdeki değişimi net bir şekilde göreceksiniz.'}
                        </Text>
                    </View>
                </View>
            )}

            <View style={{ marginTop: 20 }}>
                <CustomButton
                    title="Ana Sayfaya Dön"
                    onPress={() => router.replace('/dashboard' as any)}
                    variant="secondary"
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
        alignItems: 'center',
    },
    header: {
        marginBottom: 20,
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: '900',
        color: '#FF4B4B',
        marginBottom: 10,
    },
    headerSubtitle: {
        fontSize: 15,
        color: '#666',
        textAlign: 'center',
        lineHeight: 22,
        paddingHorizontal: 10,
    },
    emptyContainer: {
        backgroundColor: '#FFFFFF',
        padding: 20,
        borderRadius: 15,
        borderWidth: 1,
        borderColor: '#EEEEEE',
        marginTop: 20,
        width: '100%',
        alignItems: 'center',
        shadowColor: 'rgba(0,0,0,0.05)',
        shadowOffset: { width: 0, height: 2 },
        shadowRadius: 5,
        elevation: 2,
    },
    emptyText: {
        fontSize: 16,
        color: '#444',
        textAlign: 'center',
        fontWeight: 'bold',
        marginBottom: 10,
    },
    emptySubText: {
        fontSize: 14,
        color: '#777',
        textAlign: 'center',
        lineHeight: 20,
    },
    chartContainer: {
        width: '100%',
        backgroundColor: '#FFFFFF',
        paddingVertical: 20,
        borderRadius: 16,
        elevation: 3,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 4 },
        alignItems: 'center',
        marginTop: 10,
    },
    chart: {
        borderRadius: 12,
        marginVertical: 10,
    },
    motivationBox: {
        width: '90%',
        backgroundColor: '#FFF0F0',
        padding: 15,
        borderRadius: 12,
        marginTop: 10,
        borderLeftWidth: 4,
        borderLeftColor: '#FF4B4B',
    },
    motivationTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#FF4B4B',
        marginBottom: 6,
    },
    motivationText: {
        fontSize: 14,
        color: '#555',
        lineHeight: 20,
    }
});
