import { Text, View, StyleSheet, TouchableOpacity } from 'react-native'
import React, { Component, useState } from 'react'
import Icon from "react-native-vector-icons/FontAwesome6"

type DisplayAreaProps = {
  value: any;
  navigation: any
};
function DisplayArea({ value, navigation }: DisplayAreaProps) {

  return (
    <View style={styles.container}>
      <View style={styles.topIcon}>
        <TouchableOpacity onPress={() => navigation.navigate("history")} >
          <Icon name="clock-rotate-left" size={22} color="white" />
        </TouchableOpacity>
      </View>
      <Text style={styles.text}>{value}</Text>
    </View >
  )

}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-between",
    alignItems: "flex-end",
    maxHeight: "40%",
    paddingBottom: 20,
    paddingRight: 25,
  },
  topIcon: {
    marginTop: 20,
  },

  text: {
    fontSize: 56,
    color: "white",
    fontWeight: "light"
  }
})


export default DisplayArea