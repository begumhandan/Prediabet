import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { LayoutAnimation, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, UIManager, View } from 'react-native';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
    UIManager.setLayoutAnimationEnabledExperimental(true);
}

const infoData = [
    { title: 'Prediyabe-TR mobil uygulaması nedir?', content: 'Prediyabet tanısı almış veya risk altında olan bireylerin sağlıklarını takip edebilmeleri ve hastalık hakkında doğru bilgiye ulaşabilmeleri için geliştirilmiş yenilikçi bir mobil uygulamadır.' },
    { title: 'Uygulamanın hedefleri nelerdir?', content: 'Kullanıcıların kan şekeri, BKİ, adım sayısı gibi verilerini takip ederek sağlıklı yaşam alışkanlıkları kazanmalarını ve diyabete ilerlemesini önlemeyi hedefler.' },
    { title: 'Tasarımcıları kimlerdir?', content: 'Türkiye\'deki uzman diyetisyenler ve yazılımcılar tarafından, prediyabet konusunda farkındalığı artırmak amacıyla tasarlanmıştır.' },
    { title: 'Sağlıklı Yaşam', content: 'Dengeli beslenme, düzenli egzersiz ve uyku düzenine dikkat edilmesi, kan şekeri regülasyonunda büyük rol oynar.' },
    { title: 'Prediyabeti Öğrenelim', content: 'Prediyabet, kişinin kan şekeri düzeyinin normalden yüksek, ancak diyabet teşhisi konulabilecek kadar yüksek olmadığı durumdur (gizli şeker).' },
    { title: 'Komplikasyonlar', content: 'Tedavi edilmezse veya yeme alışkanlıkları değiştirilmezse Tip 2 diyabet, kalp hastalıkları ve inme riskini artırabilir.' },
    { title: 'Tanı ve Tedavi Yöntemleri', content: 'Fiziksel aktivitenin artırılması, beslenme uzmanı kontrolünde bir diyet ve gerektiğinde farmakolojik tedavilerle geri çevrilebilir bir durumdur.' },
];

export default function Information() {
    const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

    const toggleAccordion = (index: number) => {
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        setExpandedIndex(expandedIndex === index ? null : index);
    };

    return (
        <ScrollView style={styles.container}>
            <Text style={styles.header}>Bilgi Kaynakları</Text>
            {infoData.map((item, index) => (
                <View key={index} style={styles.accordionContainer}>
                    <TouchableOpacity
                        style={styles.accordionHeader}
                        activeOpacity={0.7}
                        onPress={() => toggleAccordion(index)}
                    >
                        <Text style={styles.title}>{item.title}</Text>
                        <Ionicons
                            name={expandedIndex === index ? "chevron-up" : "chevron-down"}
                            size={24}
                            color="#FF4B4B"
                        />
                    </TouchableOpacity>
                    {expandedIndex === index && (
                        <View style={styles.contentContainer}>
                            <Text style={styles.content}>{item.content}</Text>
                        </View>
                    )}
                </View>
            ))}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8F9FA',
        padding: 15,
    },
    header: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 20,
        marginTop: 10,
    },
    accordionContainer: {
        marginBottom: 10,
        borderRadius: 8,
        backgroundColor: '#F8F8F8',
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: '#EEEEEE',
    },
    accordionHeader: {
        padding: 15,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
    },
    title: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#444',
        flex: 1,
        marginRight: 10,
    },
    contentContainer: {
        padding: 15,
        backgroundColor: '#FAFAFA',
        borderTopWidth: 1,
        borderTopColor: '#EEEEEE',
    },
    content: {
        fontSize: 15,
        color: '#666',
        lineHeight: 22,
    },
});
