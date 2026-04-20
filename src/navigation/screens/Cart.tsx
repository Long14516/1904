import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  FlatList,
} from "react-native";

const dataInit = [
  {
    id: "1",
    name: "Bell Pepper Red",
    weight: "1kg",
    price: 4.99,
    image: require("../../assets/pepper.png"),
    qty: 1,
  },
  {
    id: "2",
    name: "Egg Chicken Red",
    weight: "4pcs",
    price: 1.99,
    image: require("../../assets/egg.png"),
    qty: 1,
  },
  {
    id: "3",
    name: "Organic Bananas",
    weight: "12kg",
    price: 3.0,
    image: require("../../assets/banana.png"),
    qty: 1,
  },
  {
    id: "4",
    name: "Ginger",
    weight: "250gm",
    price: 2.99,
    image: require("../../assets/ginger.png"),
    qty: 1,
  },
];

export default function CartScreen() {
  const [cart, setCart] = useState(dataInit);

  const increase = (id: string) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, qty: item.qty + 1 } : item
      )
    );
  };

  const decrease = (id: string) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id && item.qty > 1
          ? { ...item, qty: item.qty - 1 }
          : item
      )
    );
  };

  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  const renderItem = ({ item }: any) => (
    <View style={styles.item}>
      <Image source={item.image} style={styles.image} />

      <View style={{ flex: 1 }}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.weight}>{item.weight}</Text>

        <View style={styles.qtyRow}>
          <TouchableOpacity onPress={() => decrease(item.id)} style={styles.btn}>
            <Text>-</Text>
          </TouchableOpacity>

          <Text style={styles.qty}>{item.qty}</Text>

          <TouchableOpacity onPress={() => increase(item.id)} style={styles.btn}>
            <Text>+</Text>
          </TouchableOpacity>
        </View>
      </View>

      <Text style={styles.price}>${item.price}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
  <Text style={styles.title}>My Cart</Text>
<View style={styles.divider} />
  <View style={{ flex: 1 }}>
    <FlatList
      data={cart}
      keyExtractor={(item) => item.id}
      renderItem={renderItem}
      ItemSeparatorComponent={() => <View style={styles.divider} />}
    />
  </View>

  <TouchableOpacity style={styles.checkout}>
    <Text style={styles.checkoutText}>Go to Checkout</Text>
    <View style={styles.totalBox}>
      <Text style={{ color: "#fff" }}>${total.toFixed(2)}</Text>
    </View>
  </TouchableOpacity>
</View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
    paddingTop:50,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  divider: {
  height: 1,
  backgroundColor: "#eee",
  marginVertical: 10,
},
  item: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  image: {
    width: 60,
    height: 60,
    marginRight: 10,
    resizeMode: "contain",
  },
  name: {
    fontWeight: "bold",
  },
  weight: {
    color: "gray",
    fontSize: 12,
  },
  qtyRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 5,
  },
 btn: {
  width: 35,
  height: 35,
  borderWidth: 1,
  borderColor: "#ddd",
  borderRadius: 10,
  justifyContent: "center",
  alignItems: "center",
},
  qty: {
    marginHorizontal: 10,
  },
  price: {
    fontWeight: "bold",
  },
  checkout: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#53B175",
    padding: 15,
    borderRadius: 15,
    marginTop: 10,
    marginBottom: 20,
  },
  checkoutText: {
    color: "#fff",
    fontWeight: "bold",
  },
  totalBox: {
    backgroundColor: "#489E67",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
  },
});