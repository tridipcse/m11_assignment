// ProductCard.js
import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";

// using React.memo for performance: prevents re-renders when props don't change
const ProductCard = React.memo(function ProductCard({ name, price, image }) {
  // Pure presentational component — no heavy logic here
  return (
    <View style={styles.card}>
      <Image source={{ uri: image }} style={styles.image} />
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={2}>{name}</Text>
        <Text style={styles.price}>${price.toFixed(2)}</Text>
      </View>
    </View>
  );
},
// optional custom comparison: shallow compare primitive props (default is shallow already)
(prevProps, nextProps) =>
  prevProps.name === nextProps.name &&
  prevProps.price === nextProps.price &&
  prevProps.image === nextProps.image
);

export default ProductCard;

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
    marginVertical: 6,
    marginHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ddd",
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOpacity: 0.03,
    shadowRadius: 4,
    elevation: 1,
  },
  image: {
    width: 72,
    height: 72,
    borderRadius: 8,
    marginRight: 12,
    backgroundColor: "#eee",
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    marginBottom: 6,
  },
  price: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
  },
});
