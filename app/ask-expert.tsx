import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, Keyboard, StyleSheet, Text, TextInput, TouchableWithoutFeedback, View } from 'react-native';
import { CustomButton } from '../components/CustomButton';

export default function AskExpert() {
    const router = useRouter();
    const [subject, setSubject] = useState('');
    const [message, setMessage] = useState('');

    const handleSend = () => {
        if (!subject || !message) {
            Alert.alert('Eksik Bilgi', 'Lütfen konu ve mesaj alanlarını doldurunuz.');
            return;
        }

        // Fake send
        Alert.alert(
            'Gönderildi',
            'Sorunuz uzmanlarımıza başarıyla iletilmiştir. En kısa sürede yanıt alacaksınız.',
            [{ text: 'Tamam', onPress: () => router.back() }]
        );
        setSubject('');
        setMessage('');
    };

    return (
        <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
            <View style={styles.container}>
                <View style={styles.header}>
                    <Ionicons name="medical" size={50} color="#FF4B4B" />
                    <Text style={styles.headerText}>Uzmana Sor</Text>
                    <Text style={styles.subText}>Beslenme, diyabet ve ölçümlerle ilgili aklınıza takılan soruları doğrudan uzmanlarımıza iletebilirsiniz.</Text>
                </View>

                <View style={styles.form}>
                    <Text style={styles.label}>Konu:</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Örn: Açlık Kan Şekeri Sonucum"
                        value={subject}
                        onChangeText={setSubject}
                        placeholderTextColor="#AAA"
                    />

                    <Text style={styles.label}>Mesajınız:</Text>
                    <TextInput
                        style={[styles.input, styles.textArea]}
                        placeholder="Sorunuzu detaylı bir şekilde yazabilirsiniz..."
                        value={message}
                        onChangeText={setMessage}
                        multiline
                        numberOfLines={6}
                        textAlignVertical="top"
                        placeholderTextColor="#AAA"
                    />

                    <View style={styles.buttonRow}>
                        <CustomButton
                            title="İptal"
                            onPress={() => router.back()}
                            variant="secondary"
                            style={styles.actionBtn}
                        />
                        <CustomButton
                            title="Gönder"
                            onPress={handleSend}
                            variant="primary"
                            style={styles.actionBtn}
                            icon={<Ionicons name="send" size={20} color="#FFFFFF" style={{ marginRight: 8 }} />}
                        />
                    </View>
                </View>
            </View>
        </TouchableWithoutFeedback>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F5F5',
        padding: 20,
    },
    header: {
        alignItems: 'center',
        marginVertical: 20,
    },
    headerText: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#333',
        marginTop: 10,
    },
    subText: {
        textAlign: 'center',
        color: '#666',
        marginTop: 8,
        lineHeight: 22,
    },
    form: {
        backgroundColor: '#FFFFFF',
        padding: 20,
        borderRadius: 12,
        elevation: 3,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 5,
        shadowOffset: { width: 0, height: 2 },
    },
    label: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#444',
        marginBottom: 8,
    },
    input: {
        backgroundColor: '#F9F9F9',
        borderWidth: 1,
        borderColor: '#DDDDDD',
        borderRadius: 8,
        padding: 12,
        fontSize: 16,
        marginBottom: 20,
        color: '#333',
    },
    textArea: {
        height: 120,
    },
    buttonRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 10,
        gap: 10,
    },
    actionBtn: {
        flex: 1,
    }
});
