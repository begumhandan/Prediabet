import { FontAwesome, Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Linking, ScrollView, StyleSheet, View } from 'react-native';
import { CustomButton } from '../components/CustomButton';

export default function Contact() {
    const router = useRouter();

    const handlePress = (type: string) => {
        switch (type) {
            case 'phone':
                Linking.openURL('tel:+905555555555');
                break;
            case 'email':
                Linking.openURL('mailto:info@prediabet-tr.com');
                break;
            case 'website':
                Linking.openURL('https://www.google.com'); // Placeholder
                break;
            case 'whatsapp':
                Linking.openURL('https://wa.me/905555555555');
                break;
            case 'expert':
                router.push('/ask-expert' as any);
                break;
        }
    };

    return (
        <ScrollView style={styles.container}>
            <View style={styles.buttonsContainer}>
                <CustomButton
                    title="Telefon ile Ara"
                    variant="secondary"
                    onPress={() => handlePress('phone')}
                    icon={<Ionicons name="call" size={24} color="#FF4B4B" style={styles.icon} />}
                    style={styles.btn}
                />
                <CustomButton
                    title="E-Posta Gönder"
                    variant="secondary"
                    onPress={() => handlePress('email')}
                    icon={<Ionicons name="mail" size={24} color="#FF4B4B" style={styles.icon} />}
                    style={styles.btn}
                />
                <CustomButton
                    title="Web Sitemizi Ziyaret Et"
                    variant="secondary"
                    onPress={() => handlePress('website')}
                    icon={<Ionicons name="globe" size={24} color="#FF4B4B" style={styles.icon} />}
                    style={styles.btn}
                />
                <CustomButton
                    title="WhatsApp ile Yaz"
                    variant="secondary"
                    onPress={() => handlePress('whatsapp')}
                    icon={<FontAwesome name="whatsapp" size={24} color="#25D366" style={styles.icon} />}
                    style={styles.btn}
                />
                <CustomButton
                    title="Uzmana Sor"
                    variant="primary"
                    onPress={() => handlePress('expert')}
                    icon={<Ionicons name="person" size={24} color="#FFFFFF" style={styles.icon} />}
                    style={{ ...styles.btn, marginTop: 20 }}
                />
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    buttonsContainer: {
        padding: 20,
        marginTop: 20,
    },
    btn: {
        marginBottom: 15,
        justifyContent: 'flex-start',
        paddingHorizontal: 20,
    },
    icon: {
        marginRight: 15,
    }
});
