
import React from 'react';
import { Text, View, StyleSheet } from 'react-native';

const OtpVerificationScreen = () => {
  return (
    <View style={styles.container}>
      <Text>OTP Verification Screen</Text>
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

export default OtpVerificationScreen;
