import { View, Text, StyleSheet, StatusBar } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context';

const Container = ({ children }: { children: any }) => {
    return (
        <SafeAreaView style={styles.container}>
            {children}
        </SafeAreaView >
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor : "black"
    },
});

export default Container