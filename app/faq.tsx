import { ScrollView, StyleSheet, Text, View } from 'react-native';

const faqs = [
    { q: "Prediyabet nedir?", a: "Prediyabet, kan şekeri düzeyinin normalden yüksek olduğu, ancak henüz tip 2 diyabet tanısı koymak için yeterli seviyede bulunmadığı duruma verilen isimdir. Gizli şeker olarak da bilinir." },
    { q: "Prediyabet geri döndürülebilir mi?", a: "Evet. Sağlıklı beslenme, düzenli egzersiz ve kilo kontrolü ile prediyabet geri döndürülebilir ve tip 2 diyabetin önlenmesi mümkündür." },
    { q: "Kan şekeri ölçümü ne sıklıkla yapılmalı?", a: "Bu durum, hekiminizin veya diyetisyeninizin önerisine göre değişir. Genellikle sabahları aç karnına veya yemeklerden 2 saat sonra tokluk şekeri ölçülür." },
    { q: "Risk faktörleri nelerdir?", a: "Fazla kilo, hareketsizlik, ailede diyabet öyküsü, hipertansiyon ve ilerleyen yaş başlıca risk faktörleri arasındadır." },
    { q: "Hangi besinlerden uzak durmalıyım?", a: "Basit şekerler, işlenmiş karbonhidratlar, şekerli içecekler ve aşırı yağlı paketli gıdalar tüketiminden kaçınılmalıdır." },
    { q: "Haftalık ne kadar adım atmalıyım?", a: "Dünya Sağlık Örgütü, sağlıklı yetişkinlerin haftada en az 150 dakika orta şiddetli fiziksel aktivite yapmasını (örneğin tempolu yürüyüş), bu da genelde günde 7.000-10.000 adıma denk gelir, tavsiye etmektedir." },
];

export default function FAQ() {
    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.content}>
            <Text style={styles.header}>Sıkça Sorulan Sorular</Text>

            {faqs.map((faq, index) => (
                <View key={index} style={styles.card}>
                    <Text style={styles.question}>{index + 1}. {faq.q}</Text>
                    <Text style={styles.answer}>{faq.a}</Text>
                </View>
            ))}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8F9FA',
    },
    content: {
        padding: 15,
    },
    header: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 20,
        marginTop: 10,
        textAlign: 'center',
    },
    card: {
        backgroundColor: '#FFFFFF',
        padding: 18,
        borderRadius: 12,
        marginBottom: 15,
        elevation: 2,
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowRadius: 5,
        shadowOffset: { width: 0, height: 2 },
    },
    question: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#FF4B4B',
        marginBottom: 8,
    },
    answer: {
        fontSize: 15,
        color: '#555',
        lineHeight: 22,
    },
});
