
import React from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  Image,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const categories = [
  'All',
  'Purifiers',
  'Dispensers',
  'Pumps',
  'Filters',
];

const products = [
  {
    id: '1',
    name: 'Premium RO Water Purifier',
    price: '₹12,999',
    oldPrice: '₹15,999',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600',
  },
  {
    id: '2',
    name: 'Hot & Cold Water Dispenser',
    price: '₹8,499',
    oldPrice: '₹10,999',
    image: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=600',
  },
  {
    id: '3',
    name: 'Water Filter Cartridge',
    price: '₹1,299',
    oldPrice: '₹1,799',
    image: 'https://images.unsplash.com/photo-1523362628745-0c100150b504?w=600',
  },
  {
    id: '4',
    name: 'Premium Water Bottle',
    price: '₹499',
    oldPrice: '₹699',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600',
  },
];

export default function HomeScreen() {
  const [selectedCategory, setSelectedCategory] = React.useState('All');

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F5FAFF" />

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View>
            <Text style={styles.brand}>CalifncoWater</Text>
            <Text style={styles.tagline}>Pure Water. Healthy Life.</Text>
          </View>
          <TouchableOpacity style={styles.cartButton}>
            <Text style={styles.cartIcon}>🛒</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.location}>
          <Text style={styles.locationText}>📍 Delivering to your location</Text>
        </View>

        <View style={styles.searchBox}>
          <Text style={styles.searchIcon}>⌕</Text>
          <TextInput
            placeholder="Search purifiers, filters and more..."
            placeholderTextColor="#8293A5"
            style={styles.searchInput}
          />
        </View>

        <View style={styles.banner}>
          <View style={styles.bannerContent}>
            <Text style={styles.bannerSmall}>HEALTH STARTS HERE</Text>
            <Text style={styles.bannerTitle}>Pure Water,{'\n'}Better Living.</Text>
            <Text style={styles.bannerDescription}>
              Discover quality water solutions for your home.
            </Text>
            <TouchableOpacity style={styles.shopButton}>
              <Text style={styles.shopButtonText}>Explore Products →</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Shop by Category</Text>
          <Text style={styles.seeAll}>View all</Text>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {categories.map((category) => (
            <TouchableOpacity
              key={category}
              onPress={() => setSelectedCategory(category)}
              style={[
                styles.category,
                selectedCategory === category && styles.selectedCategory,
              ]}
            >
              <Text
                style={[
                  styles.categoryText,
                  selectedCategory === category && styles.selectedCategoryText,
                ]}
              >
                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Featured Products</Text>
          <Text style={styles.seeAll}>See all</Text>
        </View>

        <View style={styles.productGrid}>
          {products.map((product) => (
            <View key={product.id} style={styles.productCard}>
              <Image
                source={{ uri: product.image }}
                style={styles.productImage}
                resizeMode="cover"
              />
              <View style={styles.productInfo}>
                <Text style={styles.productName}>{product.name}</Text>
                <View style={styles.priceRow}>
                  <Text style={styles.price}>{product.price}</Text>
                  <Text style={styles.oldPrice}>{product.oldPrice}</Text>
                </View>
                <TouchableOpacity style={styles.addButton}>
                  <Text style={styles.addButtonText}>+ Add to Cart</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerTitle}>CalifncoWater</Text>
          <Text style={styles.footerText}>
            Bringing pure and healthy water to every home.
          </Text>
        </View>
      </ScrollView>

      <View style={styles.bottomNav}>
        <Text style={styles.navActive}>⌂ {'\n'}Home</Text>
        <Text style={styles.navItem}>▦ {'\n'}Categories</Text>
        <Text style={styles.navItem}>🛒 {'\n'}Cart</Text>
        <Text style={styles.navItem}>♙ {'\n'}Profile</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5FAFF',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  brand: {
    fontSize: 25,
    fontWeight: '800',
    color: '#0876C9',
  },
  tagline: {
    color: '#718096',
    fontSize: 12,
    marginTop: 3,
  },
  cartButton: {
    backgroundColor: '#E3F2FF',
    padding: 12,
    borderRadius: 14,
  },
  cartIcon: {
    fontSize: 22,
  },
  location: {
    paddingHorizontal: 20,
    marginTop: 18,
  },
  locationText: {
    color: '#52677D',
    fontSize: 13,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    marginTop: 14,
    borderRadius: 14,
    paddingHorizontal: 14,
    height: 50,
    elevation: 2,
  },
  searchIcon: {
    fontSize: 25,
    color: '#0876C9',
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    color: '#243B53',
  },
  banner: {
    margin: 20,
    borderRadius: 20,
    backgroundColor: '#0876C9',
    padding: 22,
    minHeight: 205,
    justifyContent: 'center',
  },
  bannerContent: {
    alignItems: 'flex-start',
  },
  bannerSmall: {
    color: '#BCE5FF',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 2,
  },
  bannerTitle: {
    fontSize: 29,
    lineHeight: 35,
    color: '#FFFFFF',
    fontWeight: '800',
    marginTop: 9,
  },
  bannerDescription: {
    color: '#E2F3FF',
    fontSize: 12,
    marginTop: 8,
  },
  shopButton: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 11,
    borderRadius: 10,
    marginTop: 15,
  },
  shopButtonText: {
    color: '#0876C9',
    fontWeight: '700',
    fontSize: 12,
  },
  sectionHeader: {
    paddingHorizontal: 20,
    marginTop: 12,
    marginBottom: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#183B56',
  },
  seeAll: {
    color: '#0876C9',
    fontSize: 12,
    fontWeight: '600',
  },
  category: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 19,
    paddingVertical: 11,
    borderRadius: 20,
    marginLeft: 12,
    borderWidth: 1,
    borderColor: '#E4EDF5',
  },
  selectedCategory: {
    backgroundColor: '#0876C9',
    borderColor: '#0876C9',
  },
  categoryText: {
    color: '#52677D',
    fontWeight: '600',
    fontSize: 12,
  },
  selectedCategoryText: {
    color: '#FFFFFF',
  },
  productGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 13,
    justifyContent: 'space-between',
  },
  productCard: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    marginBottom: 14,
    overflow: 'hidden',
    elevation: 2,
  },
  productImage: {
    width: '100%',
    height: 125,
    backgroundColor: '#E4F2FC',
  },
  productInfo: {
    padding: 11,
  },
  productName: {
    fontSize: 12,
    fontWeight: '700',
    color: '#243B53',
    minHeight: 34,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    gap: 6,
  },
  price: {
    color: '#0876C9',
    fontSize: 15,
    fontWeight: '800',
  },
  oldPrice: {
    color: '#98A6B3',
    fontSize: 10,
    textDecorationLine: 'line-through',
  },
  addButton: {
    backgroundColor: '#0876C9',
    paddingVertical: 10,
    borderRadius: 9,
    marginTop: 12,
    alignItems: 'center',
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
  footer: {
    padding: 25,
    alignItems: 'center',
  },
  footerTitle: {
    fontSize: 18,
    color: '#0876C9',
    fontWeight: '800',
  },
  footerText: {
    fontSize: 11,
    color: '#718096',
    marginTop: 6,
  },
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#E5EDF5',
  },
  navActive: {
    color: '#0876C9',
    textAlign: 'center',
    fontSize: 12,
    fontWeight: '800',
  },
  navItem: {
    color: '#8293A5',
    textAlign: 'center',
    fontSize: 12,
  },
});
