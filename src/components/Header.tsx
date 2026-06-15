import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Text, TouchableOpacity, View } from 'react-native';
import { useSelector } from 'react-redux';

export default function Header() {
  const items = useSelector(
    (state: any) => state.bag.items
  );

  const totalItems = items.reduce(
    (sum: number, item: any) =>
      sum + item.quantity,
    0
  );

  return (
    <View
      style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingTop: 60,
        paddingBottom: 20,
        backgroundColor: '#F0F2F4',
      }}
    >
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
        }}
      >
        <Ionicons
          name="arrow-back-outline"
          size={28}
          color="black"
        />

        <Text
          style={{
            fontSize: 32,
            fontWeight: '700',
            marginLeft: 10,
            color: 'black',
          }}
        >
          T-Shirts
        </Text>
      </View>

      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          gap: 16,
        }}
      >
        <Ionicons
          name="search-outline"
          size={26}
          color="black"
        />

        <Ionicons
          name="heart-outline"
          size={26}
          color="black"
        />

        <TouchableOpacity
          onPress={() => router.push('/bag')}
          style={{ position: 'relative' }}
        >
          <Ionicons
            name="bag-outline"
            size={28}
            color="black"
          />

          {totalItems > 0 && (
            <View
              style={{
                position: 'absolute',
                top: -8,
                right: -8,
                backgroundColor: '#4F46E5',
                width: 18,
                height: 18,
                borderRadius: 9,
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <Text
                style={{
                  color: '#fff',
                  fontSize: 10,
                  fontWeight: '700',
                }}
              >
                {totalItems}
              </Text>
            </View>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
}
