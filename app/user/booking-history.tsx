
import React from 'react';
import { Text, View, StyleSheet } from 'react-native';

const BookingHistoryScreen = () => {
  return (
    <View style={styles.container}>
      <Text>Booking History Screen</Text>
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

export default BookingHistoryScreen;
