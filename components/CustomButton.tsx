import React from 'react';
import { StyleSheet, Text, TextStyle, TouchableOpacity, ViewStyle } from 'react-native';

interface ButtonProps {
    title: string;
    onPress: () => void;
    variant?: 'primary' | 'secondary' | 'grid';
    style?: ViewStyle;
    textStyle?: TextStyle;
    icon?: React.ReactNode;
}

export const CustomButton: React.FC<ButtonProps> = ({ title, onPress, variant = 'primary', style, textStyle, icon }) => {
    return (
        <TouchableOpacity
            style={[
                styles.button,
                variant === 'primary' && styles.primaryButton,
                variant === 'secondary' && styles.secondaryButton,
                variant === 'grid' && styles.gridButton,
                style
            ]}
            onPress={onPress}
            activeOpacity={0.8}
        >
            {icon}
            <Text style={[
                styles.text,
                variant === 'primary' && styles.primaryText,
                variant === 'secondary' && styles.secondaryText,
                variant === 'grid' && styles.gridText,
                textStyle
            ]}>
                {title}
            </Text>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    button: {
        borderRadius: 20,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 6, // shadow for Android
        shadowColor: 'rgba(0, 0, 0, 0.15)', // softer shadow for iOS
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 1,
        shadowRadius: 10,
        paddingVertical: 16,
        paddingHorizontal: 22,
        marginVertical: 10,
    },
    primaryButton: {
        backgroundColor: '#FF4B4B',
        width: '100%',
    },
    primaryText: {
        color: '#FFFFFF',
        fontWeight: 'bold',
        fontSize: 16,
    },
    secondaryButton: {
        backgroundColor: '#F7F7F7',
    },
    secondaryText: {
        color: '#333333',
        fontWeight: '600',
        fontSize: 16,
    },
    gridButton: {
        backgroundColor: '#FFFFFF',
        flexDirection: 'column',
        width: '45%',
        aspectRatio: 1, // square
        margin: 10,
        justifyContent: 'center',
    },
    gridText: {
        color: '#444444',
        fontWeight: 'bold',
        fontSize: 14,
        marginTop: 8,
        textAlign: 'center',
    },
    text: {
        textAlign: 'center',
    }
});
