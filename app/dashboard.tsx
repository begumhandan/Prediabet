import { FontAwesome5, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { CustomButton } from '../components/CustomButton';

export default function Dashboard() {
    const router = useRouter();

    const menuItems = [
        { title: 'Profil', path: '/profile', icon: <Ionicons name="person-circle-outline" size={40} color="#FF4B4B" /> },
        { title: 'Bilgilendirme', path: '/information', icon: <Ionicons name="information-circle-outline" size={40} color="#FF4B4B" /> },
        { title: 'BKİ Hesaplama', path: '/bmi-calculator', icon: <MaterialCommunityIcons name="weight-kilogram" size={40} color="#FF4B4B" /> },
        { title: 'Ön Testler', path: '/survey', icon: <Ionicons name="document-text-outline" size={40} color="#FF4B4B" /> },
        { title: 'Son Testler', path: '/post-tests', icon: <Ionicons name="document-text" size={40} color="#FF4B4B" /> },
        { title: 'Gelişim Raporum', path: '/progress-report', icon: <Ionicons name="stats-chart" size={40} color="#FF4B4B" /> },
        { title: 'İletişim', path: '/contact', icon: <Ionicons name="call-outline" size={40} color="#FF4B4B" /> },
        { title: 'Hakkımızda', path: '/about-us', icon: <Ionicons name="people-circle-outline" size={40} color="#FF4B4B" /> },
        { title: 'S.S.S.', path: '/faq', icon: <Ionicons name="help-circle-outline" size={40} color="#FF4B4B" /> },
        { title: 'Besin Ekle', path: '/add-food', icon: <MaterialCommunityIcons name="food-apple-outline" size={40} color="#FF4B4B" /> },
        { title: 'Adımsayar', path: '/pedometer', icon: <FontAwesome5 name="walking" size={40} color="#FF4B4B" /> },
        { title: 'Su Takibi', path: '/water-tracking', icon: <Ionicons name="water-outline" size={40} color="#FF4B4B" /> },
        { title: 'Hatırlatıcılar', path: '/reminders', icon: <Ionicons name="notifications-outline" size={40} color="#FF4B4B" /> },
    ];

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.content}>
            <View style={styles.logoContainer}>
                <Text style={styles.logoText}>PREDİABET</Text>
                <Text style={styles.logoSubText}>Sağlık Takibi & Bilgilendirme</Text>
            </View>

            <View style={styles.gridContainer}>
                {menuItems.map((item, index) => (
                    <CustomButton
                        key={index}
                        title={item.title}
                        onPress={() => router.push(item.path as any)}
                        variant="grid"
                        icon={item.icon}
                    />
                ))}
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
    logoContainer: {
        alignItems: 'center',
        marginVertical: 30,
    },
    logoText: {
        fontSize: 36,
        fontWeight: '900',
        color: '#FF4B4B',
        letterSpacing: 2,
    },
    logoSubText: {
        fontSize: 14,
        color: '#888',
        marginTop: 5,
    },
    gridContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
        width: '100%',
    }
});
