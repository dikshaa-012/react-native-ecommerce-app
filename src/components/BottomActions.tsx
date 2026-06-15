import {
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

export default function BottomActions({
  onSort,
  onFilter,
}: any) {
  return (
    <View
  style={{
    position: 'absolute',
    bottom: 25,
    left: 24,
    right: 24,
    height: 64,
    backgroundColor: '#fff',
    borderRadius: 32,
    flexDirection: 'row',
    elevation: 8,
    alignItems: 'center',
  }}
>
  <TouchableOpacity
    style={{
      flex: 1,
      alignItems: 'center',
    }}
    onPress={onSort}
  >
    <Text
      style={{
        fontSize: 22,
      }}
    >
      ↕
    </Text>

    <Text>Sort by</Text>
  </TouchableOpacity>

  <View
    style={{
      width: 1,
      height: 32,
      backgroundColor: '#4342FF',
    }}
  />

  <TouchableOpacity
    style={{
      flex: 1,
      alignItems: 'center',
    }}
    onPress={onFilter}
  >
    <Text
      style={{
        fontSize: 22,
      }}
    >
      ⚙
    </Text>

    <Text>Filters</Text>
  </TouchableOpacity>
</View>
  );
}
