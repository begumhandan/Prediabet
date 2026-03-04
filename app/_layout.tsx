import { Ionicons } from '@expo/vector-icons';
import { Stack, useRouter } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

export default function RootLayout() {
  const router = useRouter();

  return (
    <SafeAreaProvider>
      <Stack
        screenOptions={({ route }) => ({
          headerStyle: {
            backgroundColor: '#FF4B4B',
          },
          headerTintColor: '#FFFFFF',
          headerTitleStyle: {
            fontWeight: 'bold',
            fontSize: 20,
          },
          headerTitleAlign: 'center',
          headerLeft: () => (
            (route.name !== 'index' && route.name !== 'dashboard') ? (
              <TouchableOpacity onPress={() => router.back()} style={styles.headerButton}>
                <Ionicons name="chevron-back" size={24} color="#FFFFFF" />
                <Text style={styles.headerButtonText}>Geri</Text>
              </TouchableOpacity>
            ) : null
          ),
          headerRight: () => (
            route.name !== 'index' ? (
              <TouchableOpacity onPress={() => router.replace('/')} style={styles.headerButton}>
                <Text style={styles.headerButtonText}>Çıkış</Text>
                <Ionicons name="log-out-outline" size={24} color="#FFFFFF" />
              </TouchableOpacity>
            ) : null
          ),
        })}
      >
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="dashboard" options={{ title: 'PREDİABET', headerLeft: () => null }} />
        <Stack.Screen name="profile" options={{ title: 'Profil Güncelleme' }} />
        <Stack.Screen name="information" options={{ title: 'Bilgilendirme' }} />
        <Stack.Screen name="bmi-calculator" options={{ title: 'BKİ Hesaplama' }} />
        <Stack.Screen name="pedometer" options={{ title: 'Adımsayar' }} />
        <Stack.Screen name="about-us" options={{ title: 'Hakkımızda' }} />
        <Stack.Screen name="faq" options={{ title: 'S.S.S.' }} />
        <Stack.Screen name="contact" options={{ title: 'İletişim' }} />
        <Stack.Screen name="ask-expert" options={{ title: 'Uzmana Sor' }} />
        <Stack.Screen name="add-food" options={{ title: 'Besin Ekle' }} />
        <Stack.Screen name="saved-foods" options={{ title: 'Eklenen Besinler' }} />
        <Stack.Screen name="water-tracking" options={{ title: 'Su Takibi' }} />
        <Stack.Screen name="reminders" options={{ title: 'Hatırlatıcılar' }} />
        <Stack.Screen name="survey" options={{ title: 'FINDRISK ANKETİ' }} />
        <Stack.Screen name="post-tests" options={{ title: 'Son Testler' }} />
        <Stack.Screen name="progress-report" options={{ title: 'Gelişim Raporu' }} />
      </Stack>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  headerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  headerButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    marginHorizontal: 4,
  }
});
