import { View, Text, StyleSheet, ImageBackground } from "react-native";
import React from "react";
import icedCoffee from "@/assets/images/iced-coffee.png";

const app = () => {
  return (
    <View style={styles.container}>
      <ImageBackground
        source={icedCoffee}
        resizeMode="cover"
        style={styles.image}
      >
        <Text style={styles.text}>Coffee Center</Text>
      </ImageBackground>
    </View>
  );
};

export default app;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "column",
    backgroundColor: "#222",
  },
  image: {
    width: "100%",
    height: "100%",
    flex: 1,
    resizeMode: "center",
    justifyContent: "center",
  },
  text: {
    color: "white",
    fontSize: 32,
    fontWeight: "bold",
    textAlign: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
});
