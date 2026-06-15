import {
  ActivityIndicator,
  FlatList,
  Text,
  View,
} from 'react-native';

import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';

import BottomActions from '../components/BottomActions';
import FilterModal from '../components/FilterModal';
import Header from '../components/Header';
import ProductCard from '../components/ProductCard';
import SortModal from '../components/SortModal';
import { addToBag } from '../redux/bagSlice';
import { getProducts } from '../services/api';
import { Product } from '../types/Product';

export default function ProductsScreen() {
  const [products, setProducts] = useState<Product[]>([]);
  const [displayProducts, setDisplayProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [sortVisible, setSortVisible] = useState(false);
  const [filterVisible, setFilterVisible] =
    useState(false);
  const [selectedCategory, setSelectedCategory] =
    useState<string | null>(null);
  const categories = [
    ...new Set(
      products.map(product => product.category)
    ),
  ];
  const applyFilter = () => {
    if (!selectedCategory) return;

    const filtered = products.filter(
      product =>
        product.category === selectedCategory
    );

    setDisplayProducts(filtered);
    setFilterVisible(false);
  };
  const clearFilter = () => {
    setDisplayProducts(products);
    setSelectedCategory(null);
    setFilterVisible(false);
  };
  const handleSort = (type: string) => {
  let sorted = [...displayProducts];

  if (type === 'low') {
    sorted.sort((a, b) => a.price - b.price);
  }

  if (type === 'high') {
    sorted.sort((a, b) => b.price - a.price);
  }

  if (type === 'rating') {
    sorted.sort(
      (a, b) => b.rating.rate - a.rating.rate
    );
  }

  setDisplayProducts(sorted);
  setSortVisible(false);
};

  const dispatch = useDispatch();

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const data = await getProducts();
      setProducts(data);
      setDisplayProducts(data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <ActivityIndicator size="large" />;
  }

  return (
  <View style={{ flex: 1, backgroundColor: '#F5F5F5', }}>
    <Header />

    <Text
      style={{
        marginTop: 12,
        marginLeft: 16,
        marginBottom: 12,
        color: '#666',
        fontSize: 14,
      }}
    >
      Showing {displayProducts.length} results
    </Text>

    <FlatList
      data={displayProducts}
      keyExtractor={(item) => item.id.toString()}
      numColumns={2}
      contentContainerStyle={{
        paddingHorizontal: 16,
        paddingBottom: 140,
      }}
      columnWrapperStyle={{
        justifyContent: 'space-between',
      }}
      showsVerticalScrollIndicator={false}
      renderItem={({ item }) => (
        <ProductCard
          product={item}
          onAddToBag={(product: Product) =>
            dispatch(addToBag(product))
          }
        />
      )}
    />
    <BottomActions
      onSort={() => setSortVisible(true)}
      onFilter={() => setFilterVisible(true)}
    />
    <SortModal
  visible={sortVisible}
  onClose={() => setSortVisible(false)}
  onSelect={handleSort}
/>

<FilterModal
  visible={filterVisible}
  categories={categories}
  selectedCategory={selectedCategory}
  onSelect={setSelectedCategory}
  onApply={applyFilter}
  onClear={clearFilter}
  onClose={() => setFilterVisible(false)}
/>
  </View>
);
}
