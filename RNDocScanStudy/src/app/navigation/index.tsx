import HomeScreen from '@features/home/screens/HomeScreen';
import ScanScreen from '@features/scan/screens/ScanScreen';
import { DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from "react";
import { RootStackParamList } from "./types";

const Stack = createNativeStackNavigator<RootStackParamList>();

export function NavigationRoot() {
    return(
        <NavigationContainer theme={DefaultTheme}>
            <Stack.Navigator screenOptions={{ headerTitleAlign: 'center'}}>
                <Stack.Screen name='Home' component={HomeScreen} options={{ title: 'Doc Scanner' }} />
                <Stack.Screen name='Scan' component={ScanScreen} options={{ title: 'Scanner' }} />
            </Stack.Navigator>
        </NavigationContainer>
    )
}