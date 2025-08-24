import { View, Text, TouchableOpacity, StyleSheet, Vibration } from 'react-native'
import React from 'react'

export default function InputArea({ setValue, value }: { setValue: any, value: any }) {

    const handleInput = (val: any) => {
        Vibration.vibrate(100)
        if (val === "AC") {
            setValue("")
        }
        else if (val === "Del") {
            setValue(value.slice(0, -1))
        }
        else if (val === "=") {
            try {
                setValue(eval(value))
            } catch (error) {
                console.log(error);
            }
        } else {
            setValue(value + val)
        }
    }



    const buttons: {
        name: String,
        color: String,
        value: String
    }[][

    ] = [
            [{ name: "AC", value: "AC", color: "red" }, { name: "%", value: "%", color: "red" }, { name: "Del", value: "Del", color: "red" }, { name: "/", value: "/", color: "red" }],
            [{ name: "1", value: "1", color: "grey" }, { name: "2", value: "2", color: "grey" }, { name: "3", value: "3", color: "grey" }, { name: "x", value: "*", color: "red" }],
            [{ name: "4", value: "4", color: "grey" }, { name: "5", value: "5", color: "grey" }, { name: "6", value: "6", color: "grey" }, { name: "-", value: "-", color: "red" }],
            [{ name: "7", value: "7", color: "grey" }, { name: "8", value: "8", color: "grey" }, { name: "9", value: "9", color: "grey" }, { name: "+", value: "+", color: "red" }],
            [{ name: "0", value: "0", color: "grey" }, { name: "00", value: "00", color: "grey" }, { name: ".", value: ".", color: "grey" }, { name: "=", value: "=", color: "red" }]]

    return (
        <View style={styles.container}>

            {
                buttons.map((row, index) => (
                    <View key={index} style={styles.buttonContainer}>
                        {row.map((value, i) => (
                            <TouchableOpacity key={index + i} onPress={() => handleInput(value.value)} style={[styles.numberButton, value.color === "red" ? styles.operatorButtonColor : styles.numberButtonColor]}>
                                <Text style={styles.buttonText}>{value.name}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                ))

            }

        </View>


    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    buttonContainer: {
        flex: 1,
        flexDirection: "row",
        justifyContent: "center",
        alignItems: 'stretch'

    },
    numberButton: {
        flex: 1,
        borderRadius: 120,
        margin: 10,
        justifyContent: "center",
        alignItems: "center",

    },
    numberButtonColor: {
        backgroundColor: "grey"
    },
    operatorButtonColor: {
        backgroundColor: "#F79A0A"
    },
    buttonText: {
        fontSize: 30,
        color: "white",

    }
})