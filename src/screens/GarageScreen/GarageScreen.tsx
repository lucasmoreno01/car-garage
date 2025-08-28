import React from 'react';
import { View, Text } from 'react-native';

import { styles } from './style';
import CardView from '../../components/CardView';


export function GarageScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.cameraBox}>
        <View style={styles.triangleBorder}></View>
        <View style={[
          styles.triangleBorder,
          {
            top: 0, right: 0, transform: [{ rotate: "90deg" }]
          }]}></View>

        <View style={[
          styles.triangleBorder,
          {
            bottom: 0, right: 0, transform: [{ rotate: "180deg" }]
          }]}></View>
        <View style={[
          styles.triangleBorder,
          {
            bottom: 0, left: 0, transform: [{ rotate: "270deg" }]
          }]}></View>

        <CardView />

      </View>

    </View>
  );
}