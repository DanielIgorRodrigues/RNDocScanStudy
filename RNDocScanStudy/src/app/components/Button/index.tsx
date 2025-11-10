import React from "react";
import { AccessibilityRole, Text, TouchableOpacity } from 'react-native';
import { styles } from "./style";


type Props = {
    label: string,
    onPress: () => void;
    role?: AccessibilityRole;
 };

 export default function Button({ label, onPress, role = 'button' }: Props) {
    return (
        <TouchableOpacity
            onPress={onPress}
            accessibilityRole={role}
            accessibilityLabel={label}
            style={styles.button}
        >
            <Text style={styles.label}>{label}</Text>
        </TouchableOpacity>
    );
 }