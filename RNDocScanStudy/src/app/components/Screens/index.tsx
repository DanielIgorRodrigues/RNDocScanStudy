import React, { PropsWithChildren } from "react";
import { SafeAreaView, View } from 'react-native';
import { styles } from './styles';

export default function Screen({ children }: PropsWithChildren) {
    return (
        <SafeAreaView style={styles.safe}>
            <View style={styles.body}>{children}</View>
        </SafeAreaView>
    )
}