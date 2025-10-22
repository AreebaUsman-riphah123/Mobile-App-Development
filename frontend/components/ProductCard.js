import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function ProductCard({ name, price }) {
  return (
    <View style={styles.card}>
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.price}>{price}</Text>
      <Button title="Add to Cart" onPress={() => {}} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 15,
    borderRadius: 10,
    marginVertical: 10,
    width: '90%',
    backgroundColor: '#f9f9f9',
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  price: {
    fontSize: 16,
    marginBottom: 10,
    color: 'green',
  },
});
