import React from "react";
import { Text, View } from 'react-native';

type State = { hasError: boolean };

export default class ErrorBoundary extends React.Component<React.PropsWithChildren, State> {
    state: State = { hasError: false };
    static getDerivedStateFromError() { 
        return { 
            hasError: true 
        }; 
    }
    componentDidCatch(err: unknown) {
        console.error('Boundary Error: ', err);
    }
    render() {
        if(this.state.hasError) {
            return (
                <View>
                    <Text>Algo deu errado.</Text>
                </View>
            )
        }
    }
}