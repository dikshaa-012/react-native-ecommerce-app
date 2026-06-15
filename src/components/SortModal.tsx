import {
    Modal,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

interface Props {
  visible: boolean;
  onClose: () => void;
  onSelect: (value: string) => void;
}

export default function SortModal({
  visible,
  onClose,
  onSelect,
}: Props) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
    >
      <View style={styles.overlay}>
        <View style={styles.container}>
          <Text style={styles.title}>
            Sort By
          </Text>

          <TouchableOpacity
            style={styles.option}
            onPress={() => onSelect('low')}
          >
            <Text style={styles.optionText}>
              Price: Low to High
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.option}
            onPress={() => onSelect('high')}
          >
            <Text style={styles.optionText}>
              Price: High to Low
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.option}
            onPress={() => onSelect('rating')}
          >
            <Text style={styles.optionText}>
              Rating: High to Low
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={onClose}
          >
            <Text style={styles.close}>
              Close
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor:
      'rgba(0,0,0,0.4)',
  },

  container: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    padding: 24,
  },

  title: {
    fontSize: 30,
    fontWeight: '700',
    marginBottom: 25,
  },

  option: {
    paddingVertical: 18,
    borderBottomWidth: 1,
    borderColor: '#EEE',
  },

  optionText: {
    fontSize: 18,
  },

  close: {
    color: 'red',
    marginTop: 20,
    fontSize: 16,
  },
});
