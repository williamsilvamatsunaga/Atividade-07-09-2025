import React from "react";
import { TouchableOpacity } from "react-native";
import styles from "./styles";

export default function TouchableOpacityComponent({ onPress, children }) {
  return (
    <TouchableOpacity
      style={styles.touchable}
      activeOpacity={0.7}
      onPress={onPress}
    >
      {children}
    </TouchableOpacity>
  );
}
