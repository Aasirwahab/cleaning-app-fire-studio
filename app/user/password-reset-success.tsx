
import React from 'react';
import { Text, View, StyleSheet } from 'react-native';

const PasswordResetSuccessScreen = () => {
  return (
    <View style={styles.container}>
      <Text>Password Reset Success Screen</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default PasswordResetSuccessScreen;
