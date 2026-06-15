import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useDispatch, useSelector } from 'react-redux';

import {
  decreaseQuantity,
  increaseQuantity,
  removeFromBag,
} from '../redux/bagSlice';

export default function BagScreen() {
  const dispatch = useDispatch();

  const items = useSelector(
    (state: any) => state.bag.items
  );

  const totalItems = items.reduce(
    (sum: number, item: any) =>
      sum + item.quantity,
    0
  );

  const grandTotal = items.reduce(
    (sum: number, item: any) =>
      sum + item.price * item.quantity,
    0
  );

  if (items.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <View style={styles.emptyHeader}>
          <TouchableOpacity
            onPress={() => router.back()}
          >
            <Ionicons
              name="arrow-back-outline"
              size={28}
            />
          </TouchableOpacity>

          <Text style={styles.bagTitle}>
            Bag
          </Text>

          <Ionicons
            name="heart-outline"
            size={28}
          />
        </View>

        <Ionicons
          name="bag-handle-outline"
          size={120}
          color="#CFCFCF"
        />

        <Text style={styles.oops}>
          OOPS ☹
        </Text>

        <Text style={styles.emptyText}>
          Your bag is empty.
        </Text>

        <TouchableOpacity
          style={styles.shopButton}
          onPress={() => router.back()}
        >
          <Text style={styles.shopButtonText}>
            Start shopping
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      {/* Header */}

      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
        >
          <Ionicons
            name="arrow-back-outline"
            size={28}
          />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>
          Bag
        </Text>

        <Ionicons
          name="heart-outline"
          size={28}
        />
      </View>

      {/* Delivery Banner */}

      <View style={styles.deliveryBox}>
        <Text
          style={{
            fontWeight: '700',
            fontSize: 18,
          }}
        >
          Delivering in 60 min
        </Text>

        <Text
          style={{
            color: '#666',
          }}
        >
          Free delivery available
        </Text>
      </View>

      <Text style={styles.freeText}>
        Yay! Your order is eligible for
        FREE delivery.
      </Text>

      <FlatList
        data={items}
        keyExtractor={(item) =>
          item.id.toString()
        }
        contentContainerStyle={{
          paddingBottom: 200,
        }}
        renderItem={({ item }) => (
          <View style={styles.itemCard}>
            <View style={styles.imageBox}>
              <Image
                source={{
                  uri: item.image,
                }}
                style={styles.image}
              />
            </View>

            <View style={{ flex: 1 }}>
              <Text
                numberOfLines={1}
                style={styles.itemTitle}
              >
                {item.title}
              </Text>

              <Text
                numberOfLines={2}
                style={styles.desc}
              >
                Product description
              </Text>

              <Text style={styles.price}>
                ₹
                {Math.round(
                  item.price * 85
                )}
              </Text>

              <View
                style={styles.quantityContainer}
              >
                <TouchableOpacity
                  onPress={() =>
                    dispatch(
                      decreaseQuantity(
                        item.id
                      )
                    )
                  }
                >
                  <Ionicons
                    name="remove"
                    size={22}
                  />
                </TouchableOpacity>

                <Text
                  style={{
                    fontSize: 22,
                    fontWeight: '700',
                  }}
                >
                  {item.quantity}
                </Text>

                <TouchableOpacity
                  onPress={() =>
                    dispatch(
                      increaseQuantity(
                        item.id
                      )
                    )
                  }
                >
                  <Ionicons
                    name="add"
                    size={22}
                  />
                </TouchableOpacity>
              </View>

              <TouchableOpacity
                onPress={() =>
                  dispatch(
                    removeFromBag(
                      item.id
                    )
                  )
                }
              >
                <Text
                  style={{
                    color: '#4F46E5',
                    marginTop: 8,
                    fontWeight: '600',
                  }}
                >
                  Remove
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      {/* Bottom Checkout */}

      <View style={styles.bottomBar}>
        <View>
          <Text
            style={{
              color: '#666',
            }}
          >
            Total Items
          </Text>

          <Text
            style={{
              fontSize: 24,
              fontWeight: '700',
            }}
          >
            {totalItems}
          </Text>
        </View>

        <View>
          <Text
            style={{
              color: '#666',
            }}
          >
            Grand Total
          </Text>

          <Text
            style={{
              fontSize: 24,
              fontWeight: '700',
            }}
          >
            ₹
            {Math.round(
              grandTotal * 85
            )}
          </Text>
        </View>

        <TouchableOpacity
          style={styles.payButton}
        >
          <Text
            style={{
              color: '#fff',
              fontWeight: '700',
              fontSize: 16,
            }}
          >
            Proceed to Pay
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },

  header: {
    backgroundColor: '#fff',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 55,
    paddingBottom: 20,
  },

  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
  },

  deliveryBox: {
    backgroundColor: '#fff',
    marginTop: 10,
    padding: 15,
  },

  freeText: {
    color: '#4F46E5',
    fontWeight: '700',
    fontSize: 18,
    margin: 15,
  },

  itemCard: {
    flexDirection: 'row',
    marginHorizontal: 15,
    marginBottom: 15,
  },

  imageBox: {
    width: 120,
    height: 140,
    borderRadius: 15,
    backgroundColor: '#ECECEC',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },

  image: {
    width: 90,
    height: 90,
    resizeMode: 'contain',
  },

  itemTitle: {
    fontSize: 18,
    fontWeight: '700',
  },

  desc: {
    color: '#666',
    marginTop: 4,
  },

  price: {
    marginTop: 8,
    fontSize: 28,
    fontWeight: '700',
  },

  quantityContainer: {
    marginTop: 10,
    width: 130,
    borderWidth: 1,
    borderColor: '#4F46E5',
    borderRadius: 25,
    paddingVertical: 8,
    paddingHorizontal: 18,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  bottomBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#fff',
    padding: 20,
  },

  payButton: {
    marginTop: 15,
    backgroundColor: '#4F46E5',
    borderRadius: 30,
    paddingVertical: 16,
    alignItems: 'center',
  },

  emptyContainer: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
    paddingTop: 60,
  },

  emptyHeader: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginBottom: 100,
  },

  bagTitle: {
    fontSize: 28,
    fontWeight: '700',
  },

  oops: {
    fontSize: 40,
    fontWeight: '700',
    marginTop: 20,
  },

  emptyText: {
    fontSize: 22,
    marginTop: 10,
  },

  shopButton: {
    marginTop: 40,
    backgroundColor: '#4F46E5',
    borderRadius: 30,
    paddingVertical: 16,
    paddingHorizontal: 60,
  },

  shopButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
});
