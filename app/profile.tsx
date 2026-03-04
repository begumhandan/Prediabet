import { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, View } from 'react-native';
import { CustomButton } from '../components/CustomButton';
import { useStore } from '../store/useStore';

export default function Profile() {
    const { userProfile, setUserProfile } = useStore();
    const [name, setName] = useState(userProfile.name);
    const [email, setEmail] = useState(userProfile.email);
    const [phone, setPhone] = useState(userProfile.phone);
    const [password, setPassword] = useState('');

    const handleUpdate = () => {
        setUserProfile({ name, phone, email });
        // Password should ideally be handled via a real backend service.
        Alert.alert('Başarılı', 'Profil bilgileriniz güncellendi.');
    };

    return (
        <View style={styles.container}>
            <Text style={styles.label}>Adınız Soyadınız</Text>
            <TextInput
                style={styles.input}
                placeholder="Örn: Yunus Emre"
                value={name}
                onChangeText={setName}
            />

            <Text style={styles.label}>E-Posta Adresiniz</Text>
            <TextInput
                style={styles.input}
                placeholder="Örn: ornek@email.com"
                keyboardType="email-address"
                autoCapitalize="none"
                value={email}
                onChangeText={setEmail}
            />

            <Text style={styles.label}>Telefon Numaranız</Text>
            <TextInput
                style={styles.input}
                placeholder="Örn: 0555 555 55 55"
                keyboardType="phone-pad"
                value={phone}
                onChangeText={setPhone}
            />

            <Text style={styles.label}>Şifre</Text>
            <TextInput
                style={styles.input}
                placeholder="Yeni şifrenizi girin"
                secureTextEntry
                value={password}
                onChangeText={setPassword}
            />

            <View style={{ flex: 1 }} />
            <CustomButton
                title="Profili Güncelle"
                onPress={handleUpdate}
                variant="primary"
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#FFFFFF',
    },
    label: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 5,
        marginTop: 15,
    },
    input: {
        backgroundColor: '#F7F7F7',
        borderWidth: 1,
        borderColor: '#EFEFEF',
        borderRadius: 8,
        padding: 15,
        fontSize: 16,
        color: '#333',
    }
});
