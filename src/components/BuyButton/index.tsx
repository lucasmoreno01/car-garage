import React from 'react';
import { View, TouchableOpacity, Text } from 'react-native';
import {AntDesign} from '@expo/vector-icons';

import { styles } from './styles';

export function BuyButton() {
    return (
        <View style={styles.container}>
            <TouchableOpacity style={styles.button}>
                <AntDesign
                 name="shoppingcart" 
                 size={24} 
                 color="white"
                  style={{marginRight: 10}} />
                <Text style={styles.buttonText}>Buy Now</Text>
            </TouchableOpacity>
        </View>
    );
}