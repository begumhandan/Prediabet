import { useRouter } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { CustomButton } from '../components/CustomButton';
import { useStore } from '../store/useStore';

export default function LoginScreen() {
    const router = useRouter();
    const [isLogin, setIsLogin] = useState(true);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const setUserProfile = useStore((state) => state.setUserProfile);

    const handleAuth = () => {
        // Save to global store
        setUserProfile({
            name: !isLogin ? name : 'Örnek Kullanıcı', // MOCK DATA FOR LOGIN
            email: email,
            phone: ''
        });

        // For now, directly navigate to dashboard
        router.replace('/dashboard');
    };

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <View style={styles.logoContainer}>
                <Text style={styles.logoText}>PREDİABET</Text>
                <Text style={styles.logoSubText}>Sağlık Takibi & Bilgilendirme</Text>
            </View>

            <View style={styles.formContainer}>
                <Text style={styles.title}>{isLogin ? 'Giriş Yap' : 'Kayıt Ol'}</Text>

                {!isLogin && (
                    <TextInput
                        style={styles.input}
                        placeholder="Ad Soyad"
                        placeholderTextColor="#999"
                        value={name}
                        onChangeText={setName}
                    />
                )}

                <TextInput
                    style={styles.input}
                    placeholder="E-Posta"
                    placeholderTextColor="#999"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    value={email}
                    onChangeText={setEmail}
                />

                <TextInput
                    style={styles.input}
                    placeholder="Şifre"
                    placeholderTextColor="#999"
                    secureTextEntry
                    value={password}
                    onChangeText={setPassword}
                />

                <CustomButton
                    title={isLogin ? "GİRİŞ YAP" : "KAYIT OL"}
                    onPress={handleAuth}
                />

                <TouchableOpacity
                    onPress={() => setIsLogin(!isLogin)}
                    style={styles.switchButton}
                    activeOpacity={0.7}
                >
                    <Text style={styles.switchText}>
                        {isLogin ? 'Hesabınız yok mu? Kayıt Olun' : 'Zaten hesabınız var mı? Giriş Yapın'}
                    </Text>
                </TouchableOpacity>
            </View>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
        justifyContent: 'center',
    },
    logoContainer: {
        alignItems: 'center',
        marginBottom: 40,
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
    formContainer: {
        paddingHorizontal: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 20,
        textAlign: 'center',
    },
    input: {
        backgroundColor: '#F5F5F5',
        borderRadius: 10,
        padding: 15,
        marginBottom: 15,
        fontSize: 16,
        color: '#333',
        borderWidth: 1,
        borderColor: '#E0E0E0',
    },
    switchButton: {
        marginTop: 20,
        alignItems: 'center',
        padding: 10,
    },
    switchText: {
        color: '#FF4B4B',
        fontSize: 15,
        fontWeight: '600',
    }
});
