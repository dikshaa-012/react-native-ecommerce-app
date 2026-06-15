import { Ionicons } from '@expo/vector-icons';
import {
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

export default function ProductCard({
  product,
  onAddToBag,
}: any) {
  const originalPrice = Math.round(
    product.price * 1.7
  );

  const discount = Math.round(
    ((originalPrice - product.price) /
      originalPrice) *
      100
  );

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => onAddToBag(product)}
    >
      <View style={styles.imageWrapper}>
        <Image
          source={{ uri: product.image }}
          style={styles.image}
        />

        <Ionicons
          name="heart-outline"
          size={20}
          color="#999"
          style={styles.heart}
        />
      </View>

      <Text style={styles.brand}>
        {product.category
          .split(' ')[0]
          .toUpperCase()}
      </Text>

      <Text
        numberOfLines={1}
        style={styles.title}
      >
        {product.title}
      </Text>

      <View style={styles.priceRow}>
        <Text style={styles.price}>
          ₹{Math.round(product.price * 85)}
        </Text>

        <Text style={styles.oldPrice}>
          ₹{Math.round(originalPrice * 85)}
        </Text>

        <Text style={styles.discount}>
          {discount}% OFF
        </Text>
      </View>

      <Text style={styles.tryBuy}>
        TRY
        <Text
          style={{
            color: '#4342FF',
            fontWeight: '700',
          }}
        >
          N
        </Text>
        BUY
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48%',
    marginBottom: 20,
  },

  imageWrapper: {
    position: 'relative',
  },

  image: {
    width: '100%',
    height: 260,
    borderRadius: 12,
    backgroundColor: '#F3F3F3',
  },

  heart: {
    position: 'absolute',
    top: 10,
    right: 10,
  },

  brand: {
    marginTop: 10,
    fontSize: 18,
    fontWeight: '700',
    color: '#29292C',
  },

  title: {
    fontSize: 14,
    color: '#505050',
    marginTop: 4,
  },

  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    flexWrap: 'wrap',
  },

  price: {
    fontSize: 22,
    fontWeight: '700',
    color: '#29292C',
  },

  oldPrice: {
    marginLeft: 8,
    textDecorationLine: 'line-through',
    color: '#666',
    fontSize: 12,
  },

  discount: {
    marginLeft: 8,
    color: '#4342FF',
    fontWeight: '700',
    fontSize: 12,
  },

  tryBuy: {
    marginTop: 6,
    color: '#676769',
    fontWeight: '700',
    fontSize: 14,
  },
});
