
import React from 'react';
import { Text, View, StyleSheet } from 'react-native';

const BookingDetailsScreen = () => {
  return (
    <View style={styles.container}>
      <Text>Booking Details Screen</Text>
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

export default BookingDetailsScreen;
