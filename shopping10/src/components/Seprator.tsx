import {StyleSheet, Text, View} from 'react-native';
import React from 'react';

const Seprator = () => {
  return <View style={styles.seprator}></View>;
};

const styles = StyleSheet.create({
  seprator: {
    height: 0.8,
    color: '#CAD5E2',
  },
});

export default Seprator;
