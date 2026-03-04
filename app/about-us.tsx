import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function AboutUs() {
    return (
        <ScrollView style={styles.container}>
            <View style={styles.card}>
                <Text style={styles.title}>Hakkımızda</Text>
                <Text style={styles.paragraph}>
                    PREDİABET mobil uygulaması, prediyabet tanısı almış ya da bu risk grubunda olan bireylerin sağlıklı bir yaşam sürmelerini desteklemek amacıyla uzman profesyoneller tarafından geliştirilmiştir. Amacımız, kullanıcılarımıza doğru test yöntemleri, beslenme alışkanlıkları ve düzenli fiziksel aktivite konusunda rehberlik ederek, kalıcı sağlık hedeflerine ulaşmalarını sağlamaktır.
                </Text>
            </View>

            <View style={styles.imageContainer}>
                <Text style={styles.imageCaption}>Kan Şekeri Ölçüm Süreci</Text>
                <Image
                    source={{ uri: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=800&auto=format&fit=crop' }}
                    style={styles.image}
                    resizeMode="cover"
                />

                <Text style={[styles.imageCaption, { marginTop: 20 }]}>Sağlıklı Beslenme ve Takip</Text>
                <Image
                    source={{ uri: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=800&auto=format&fit=crop' }}
                    style={styles.image}
                    resizeMode="cover"
                />
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F9F9F9',
        padding: 15,
    },
    card: {
        backgroundColor: '#FFFFFF',
        padding: 20,
        borderRadius: 12,
        marginBottom: 20,
        elevation: 3,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 5,
        shadowOffset: { width: 0, height: 2 },
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#FF4B4B',
        marginBottom: 10,
        textAlign: 'center',
    },
    paragraph: {
        fontSize: 16,
        color: '#444',
        lineHeight: 24,
        textAlign: 'justify',
    },
    imageContainer: {
        backgroundColor: '#FFFFFF',
        padding: 15,
        borderRadius: 12,
        elevation: 2,
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowRadius: 4,
        shadowOffset: { width: 0, height: 1 },
        marginBottom: 30, // For scrolling padding
    },
    imageCaption: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 10,
    },
    image: {
        width: '100%',
        height: 200,
        borderRadius: 8,
        backgroundColor: '#EEEEEE',
    }
});
