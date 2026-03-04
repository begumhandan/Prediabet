import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { ScrollView, StyleSheet, Switch, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { CustomButton } from '../components/CustomButton';
import { useStore } from '../store/useStore';

export default function Reminders() {
    const { reminders, addReminder, toggleReminder, deleteReminder } = useStore();
    const [isFormVisible, setFormVisible] = useState(false);

    // Form States
    const [category, setCategory] = useState('');
    const [time, setTime] = useState('');
    const [description, setDescription] = useState('');

    const handleSave = () => {
        if (!category || !time) return;
        addReminder({ category, time, description });
        setCategory('');
        setTime('');
        setDescription('');
        setFormVisible(false);
    };

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.content}>
            <CustomButton
                title={isFormVisible ? "İptal Et" : "Yeni Hatırlatıcı Ekle"}
                onPress={() => setFormVisible(!isFormVisible)}
                variant={isFormVisible ? "secondary" : "primary"}
                icon={<Ionicons name={isFormVisible ? "close" : "add-circle-outline"} size={20} color={isFormVisible ? "#333" : "#FFF"} style={{ marginRight: 8 }} />}
            />

            {isFormVisible && (
                <View style={styles.formContainer}>
                    <Text style={styles.label}>Kategori (örn: İlaç, Ölçüm)</Text>
                    <TextInput style={styles.input} value={category} onChangeText={setCategory} placeholder="Kan Şekeri Ölçümü" />

                    <Text style={styles.label}>Saat (örn: 09:30)</Text>
                    <TextInput style={styles.input} value={time} onChangeText={setTime} placeholder="08:00" keyboardType="numbers-and-punctuation" />

                    <Text style={styles.label}>Açıklama</Text>
                    <TextInput style={styles.input} value={description} onChangeText={setDescription} placeholder="Kahvaltı öncesi..." />

                    <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
                        <Text style={styles.saveBtnText}>Kaydet</Text>
                    </TouchableOpacity>
                </View>
            )}

            <View style={styles.listContainer}>
                {reminders.length === 0 ? (
                    <Text style={styles.emptyText}>Henüz bir hatırlatıcı eklenmedi.</Text>
                ) : (
                    reminders.map((reminder) => (
                        <View key={reminder.id} style={[styles.card, !reminder.isActive && styles.cardInactive]}>
                            <View style={styles.cardHeader}>
                                <Text style={[styles.cardTime, !reminder.isActive && styles.cardTextInactive]}>{reminder.time}</Text>
                                <View style={styles.cardActions}>
                                    <Switch
                                        trackColor={{ false: "#E0E0E0", true: "#FF8C8C" }}
                                        thumbColor={reminder.isActive ? "#FF4B4B" : "#f4f3f4"}
                                        onValueChange={() => toggleReminder(reminder.id)}
                                        value={reminder.isActive}
                                    />
                                    <TouchableOpacity onPress={() => deleteReminder(reminder.id)} style={{ marginLeft: 15 }}>
                                        <Ionicons name="trash-outline" size={24} color="#FF4B4B" />
                                    </TouchableOpacity>
                                </View>
                            </View>
                            <Text style={[styles.cardCategory, !reminder.isActive && styles.cardTextInactive]}>{reminder.category}</Text>
                            {reminder.description ? (
                                <Text style={[styles.cardDesc, !reminder.isActive && styles.cardTextInactive]}>{reminder.description}</Text>
                            ) : null}
                        </View>
                    ))
                )}
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#FAFAFA' },
    content: { padding: 20 },
    formContainer: {
        backgroundColor: '#FFFFFF',
        padding: 15,
        borderRadius: 12,
        marginTop: 15,
        borderWidth: 1,
        borderColor: '#EEEEEE',
        elevation: 2,
    },
    label: { fontSize: 14, fontWeight: 'bold', color: '#555', marginBottom: 5, marginTop: 10 },
    input: { backgroundColor: '#F7F7F7', borderWidth: 1, borderColor: '#DDD', borderRadius: 8, padding: 12, fontSize: 16 },
    saveBtn: { backgroundColor: '#FF4B4B', padding: 12, borderRadius: 8, marginTop: 15, alignItems: 'center' },
    saveBtnText: { color: '#FFF', fontWeight: 'bold', fontSize: 16 },
    listContainer: { marginTop: 20 },
    emptyText: { textAlign: 'center', color: '#888', fontStyle: 'italic', marginTop: 20 },
    card: {
        backgroundColor: '#FFFFFF',
        padding: 15,
        borderRadius: 12,
        marginBottom: 15,
        borderWidth: 1,
        borderLeftWidth: 5,
        borderColor: '#EEEEEE',
        borderLeftColor: '#FF4B4B',
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
    },
    cardInactive: { opacity: 0.6, borderLeftColor: '#CCCCCC' },
    cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 5 },
    cardTime: { fontSize: 24, fontWeight: '900', color: '#FF4B4B' },
    cardCategory: { fontSize: 16, fontWeight: 'bold', color: '#333' },
    cardDesc: { fontSize: 14, color: '#666', marginTop: 4 },
    cardActions: { flexDirection: 'row', alignItems: 'center' },
    cardTextInactive: { color: '#888' }
});
