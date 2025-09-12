import React from 'react';
import { SafeAreaView, Text } from 'react-native';

export default function SafeAreaViewComponent({ children, style }) {
  return (
    <SafeAreaView style={[{ flex: 1 }, style]}>
      {children ? children : <Text>SafeAreaView ativo</Text>}
    </SafeAreaView>
  );
}
