// App.js
import React, { useEffect, useState, useCallback, useMemo } from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  Button,
  FlatList,
} from "react-native";
import { InteractionManager } from "react-native";
import ProductCard from "./ProductCard";

// --- Dummy data generator (fast, runs once) ---
function createDummyProducts(total = 40) {
  const arr = [];
  for (let i = 1; i <= total; i++) {
    arr.push({
      id: String(i),
      name: `Product ${i} — High quality item ${i}`,
      price: 5 + i * 1.75,
      image: `https://via.placeholder.com/100?text=P${i}`,
    });
  }
  return arr;
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [allProducts] = useState(() => createDummyProducts(40));
  const [showCount, setShowCount] = useState(10);

  useEffect(() => {
    const task = InteractionManager.runAfterInteractions(() => {
      setTimeout(() => {
        setLoading(false);
      }, 600);
    });
    return () => task.cancel && task.cancel();
  }, []);

  const toggleShowCount = useCallback(() => {
    setShowCount((prev) => (prev === 10 ? 20 : 10));
  }, []);

  const visibleProducts = useMemo(() => {
    return allProducts.slice(0, showCount);
  }, [allProducts, showCount]);

  const renderItem = useCallback(({ item }) => {
    return (
      <ProductCard name={item.name} price={item.price} image={item.image} />
    );
  }, []);

  const keyExtractor = useCallback((item) => item.id, []);

  const ITEM_HEIGHT = 94;
  const getItemLayout = useCallback((_, index) => {
    return { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index };
  }, []);

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loaderWrap}>
          <ActivityIndicator size="large" />
          <Text style={styles.loadingText}>Loading products...</Text>
          <Text style={styles.smallNote}>Products will render after interactions finish.</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Scrollable Product List</Text>
        <View style={styles.row}>
          <Text style={styles.countText}>Showing: {showCount} items</Text>
          <Button title={showCount === 10 ? "Show 20" : "Show 10"} onPress={toggleShowCount} />
        </View>
      </View>

      <FlatList
        data={visibleProducts}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        initialNumToRender={5}
        maxToRenderPerBatch={10}
        windowSize={7}
        removeClippedSubviews={true}
        getItemLayout={getItemLayout}
        contentContainerStyle={styles.listContent}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f5f7" },
  loaderWrap: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
  },
  smallNote: {
    marginTop: 6,
    fontSize: 12,
    color: "#666",
  },
  header: {
    padding: 12,
    borderBottomWidth: 1,
    borderColor: "#eee",
    backgroundColor: "#fff",
  },
  title: { fontSize: 18, fontWeight: "600", marginBottom: 8 },
  row: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  countText: { fontSize: 14, marginRight: 12 },
  listContent: {
    paddingBottom: 32,
    paddingTop: 8,
  },
});
