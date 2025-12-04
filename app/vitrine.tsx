import React, { useCallback, useState } from 'react';
import {
  Button,
  StyleSheet,
  View,
  Text,
  FlatList,
  ActivityIndicator,
  Image,
  TouchableOpacity,
  ScrollView
} from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import { supabase } from '../lib/supabase';

interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  image: string;
  category: string;
}

export default function VitrineScreen() {
  const [products, setProducts] = useState<Product[]>([]); 
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]); 
  const [categories, setCategories] = useState<string[]>([]); 
  const [selectedCategory, setSelectedCategory] = useState('Todos'); 
  const [loading, setLoading] = useState(true);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('title', { ascending: true }); 

      if (error) throw error;

      if (data) {
        setProducts(data);
        setFilteredProducts(data);

        const allCategories = data.map(p => p.category).filter(c => c != null && c !== '');
        const uniqueCategories = ['Todos', ...new Set(allCategories)];
        setCategories(uniqueCategories);
      }
    } catch (err: any) {
      console.error('Erro ao buscar:', err.message);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchProducts();
    }, [])
  );

  const handleFilter = (category: string) => {
    setSelectedCategory(category);
    if (category === 'Todos') {
      setFilteredProducts(products);
    } else {
      const filtered = products.filter(item => item.category === category);
      setFilteredProducts(filtered);
    }
  };

  const handleLogout = () => {
    router.replace('/');
  };

  if (loading) {
    return <View style={styles.center}><ActivityIndicator size="large" color="#007AFF" /></View>;
  }

  return (
    <View style={styles.container}>

      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Vitrine Virtual</Text>
          <Text style={styles.headerSubtitle}>Confira nossas ofertas</Text>
        </View>
        <Button title='Sair' color='#dc3545' onPress={handleLogout} />
      </View>

      <View style={styles.filterContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {categories.map((cat, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.filterButton,
                selectedCategory === cat && styles.filterButtonActive
              ]}
              onPress={() => handleFilter(cat)}
            >
              <Text style={[
                styles.filterText,
                selectedCategory === cat && styles.filterTextActive
              ]}>
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ paddingBottom: 20 }}
        ListEmptyComponent={<Text style={styles.emptyText}>Nenhum produto nesta categoria.</Text>}
        renderItem={({ item }) => (
          <View style={styles.card}>

            <Image source={{ uri: item.image }} style={styles.cardImage} />

            <View style={styles.cardInfo}>
              <View style={styles.badgeContainer}>
                <Text style={styles.badgeText}>{item.category || 'Geral'}</Text>
              </View>

              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardPrice}>R$ {item.price.toFixed(2).replace('.', ',')}</Text>

              <Text style={styles.cardDescription} numberOfLines={3}>
                {item.description}
              </Text>
            </View>
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f4f6f9' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
    elevation: 4,
    borderBottomWidth: 1,
    borderBottomColor: '#eee'
  },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: '#333' },
  headerSubtitle: { fontSize: 14, color: '#666' },

  filterContainer: { paddingVertical: 15, paddingLeft: 15 },
  filterButton: {
    backgroundColor: '#e0e0e0',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 10,
    height: 40,
    justifyContent: 'center'
  },
  filterButtonActive: { backgroundColor: '#007AFF' },
  filterText: { color: '#333', fontWeight: '600' },
  filterTextActive: { color: '#fff' },

  card: {
    backgroundColor: '#fff',
    marginHorizontal: 15,
    marginBottom: 15,
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 3,
    flexDirection: 'row',
    height: 140
  },
  cardImage: {
    width: 120,
    height: '100%',
    resizeMode: 'cover'
  },
  cardInfo: {
    flex: 1,
    padding: 12,
    justifyContent: 'space-between'
  },
  badgeContainer: {
    backgroundColor: '#f0f0f0',
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
    marginBottom: 5
  },
  badgeText: { fontSize: 10, color: '#555', textTransform: 'uppercase', fontWeight: 'bold' },
  cardTitle: { fontSize: 16, fontWeight: 'bold', color: '#222' },
  cardPrice: { fontSize: 18, color: '#27ae60', fontWeight: 'bold' },
  cardDescription: { fontSize: 12, color: '#777', lineHeight: 16 },

  emptyText: { textAlign: 'center', marginTop: 50, color: '#999', fontSize: 16 }
});