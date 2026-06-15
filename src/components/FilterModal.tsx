import {
    Modal,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

interface Props {
  visible: boolean;
  categories: string[];
  selectedCategory: string | null;
  onSelect: (
    category: string
  ) => void;
  onApply: () => void;
  onClear: () => void;
  onClose: () => void;
}

export default function FilterModal({
  visible,
  categories,
  selectedCategory,
  onSelect,
  onApply,
  onClear,
  onClose,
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
            Categories
          </Text>

          {categories.map(
            category => (
              <TouchableOpacity
                key={category}
                style={
                  styles.categoryButton
                }
                onPress={() =>
                  onSelect(category)
                }
              >
                <Text
                  style={[
                    styles.categoryText,
                    selectedCategory ===
                      category && {
                      color:
                        '#4F46E5',
                      fontWeight:
                        '700',
                    },
                  ]}
                >
                  {category}
                </Text>
              </TouchableOpacity>
            )
          )}

          <TouchableOpacity
            style={styles.applyButton}
            onPress={onApply}
          >
            <Text
              style={
                styles.applyText
              }
            >
              Apply Filter
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.clearButton}
            onPress={onClear}
          >
            <Text
              style={
                styles.clearText
              }
            >
              Clear Filter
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
    marginBottom: 20,
  },

  categoryButton: {
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderColor: '#EEE',
  },

  categoryText: {
    fontSize: 18,
    color: '#222',
  },

  applyButton: {
    marginTop: 20,
    backgroundColor:
      '#4F46E5',
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
  },

  applyText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },

  clearButton: {
    marginTop: 10,
    borderWidth: 1,
    borderColor: '#4F46E5',
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
  },

  clearText: {
    color: '#4F46E5',
    fontWeight: '700',
    fontSize: 16,
  },

  close: {
    color: 'red',
    marginTop: 20,
    textAlign: 'center',
    fontSize: 16,
  },
});
