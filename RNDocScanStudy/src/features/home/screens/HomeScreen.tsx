import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { Text } from 'react-native';
import Button from '../../../app/components/Button';
import Screen from "../../../app/components/Screens";
import { RootStackParamList } from '../../../app/navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export default function HomeScreen({ navigation }: Props) {
    return (
        <Screen>
            <Text style={{ 
                fontSize: 20, 
                fontWeight: '700',
                marginBottom: 16
            }}>
                App de Teste - Documento
            </Text>
            <Button label='Abrir Scanner' onPress={() => navigation.navigate('Scan')} />
        </Screen>
    )
}
