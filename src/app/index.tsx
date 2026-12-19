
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
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const categories = ['All', 'Purifiers', 'Dispensers', 'Pumps', 'Filters'];

const products = [
  {
    id: '1',
    name: 'Premium RO Water Purifier',
    category: 'Purifiers',
    price: 12999,
    oldPrice: 15999,
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600',
    rating: '4.8',
  },
  {
    id: '2',
    name: 'Hot & Cold Water Dispenser',
    category: 'Dispensers',
    price: 8499,
    oldPrice: 10999,
    image: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=600',
    rating: '4.7',
  },
  {
    id: '3',
    name: 'Advanced Water Filter Cartridge',
    category: 'Filters',
    price: 1299,
    oldPrice: 1799,
    image: 'https://images.unsplash.com/photo-1523362628745-0c100150b504?w=600',
    rating: '4.6',
  },
  {
    id: '4',
    name: 'Premium Drinking Water Bottle',
    category: 'Filters',
    price: 499,
    oldPrice: 699,
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600',
    rating: '4.5',
  },
  {
    id: '5',
    name: 'Domestic Water Pump',
    category: 'Pumps',
    price: 3499,
    oldPrice: 4299,
    image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=600',
    rating: '4.7',
  },
  {
    id: '6',
    name: 'Smart RO Purification System',
    category: 'Purifiers',
    price: 18499,
    oldPrice: 21999,
    image: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=600',
    rating: '4.9',
  },
];

const formatPrice = (price: number) =>
  '₹' + price.toLocaleString('en-IN');

export default function HomeScreen() {
  const [selectedCategory, setSelectedCategory] = React.useState('All');
  const [search, setSearch] = React.useState('');
  const [cartCount, setCartCount] = React.useState(0);

  const scrollRef = React.useRef<ScrollView>(null);
  const productSectionY = React.useRef(0);

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === 'All' ||
      product.category === selectedCategory;

    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const addToCart = (productName: string) => {
    setCartCount((previous) => previous + 1);
    Alert.alert('Added to Cart', `${productName} added successfully!`);
  };

  const openCart = () => {
    Alert.alert(
      'My Cart',
      `You have ${cartCount} item(s) in your cart.\n\nCart checkout will be connected in the next development step.`
    );
  };

  const scrollToProducts = () => {
    scrollRef.current?.scrollTo({
      y: productSectionY.current,
      animated: true,
    });
  };

  const openProfile = () => {
    Alert.alert(
      'My Profile',
      'Profile and login features will be connected in the next development step.'
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F4F8FC" />

      <ScrollView
        ref={scrollRef}
        showsVerticalScrollIndicator={false}
      >
        {/* HEADER */}
        <View style={styles.header}>
          <View>
            <Text style={styles.brand}>
              Califnco<Text style={styles.brandHighlight}>Water.</Text>
            </Text>
            <Text style={styles.tagline}>
              Pure Water. Healthy Life.
            </Text>
          </View>

          <TouchableOpacity
            style={styles.cartButton}
            onPress={openCart}
          >
            <Text style={styles.cartIcon}>🛒</Text>
            {cartCount > 0 && (
              <View style={styles.cartBadge}>
                <Text style={styles.cartBadgeText}>
                  {cartCount}
                </Text>
              </View>
            )}
          </TouchableOpacity>
        </View>

        {/* LOCATION */}
        <View style={styles.locationRow}>
          <Text style={styles.locationIcon}>📍</Text>
          <View>
            <Text style={styles.locationLabel}>DELIVERING TO</Text>
            <Text style={styles.locationText}>
              Your location
            </Text>
          </View>
        </View>

        {/* SEARCH */}
        <View style={styles.searchBox}>
          <Text style={styles.searchIcon}>⌕</Text>
          <TextInput
            placeholder="Search water products..."
            placeholderTextColor="#91A0B2"
            style={styles.searchInput}
            value={search}
            onChangeText={setSearch}
          />
          {search.length > 0 && (
            <TouchableOpacity onPress={() => setSearch('')}>
              <Text style={styles.clearSearch}>✕</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* HERO BANNER */}
        <View style={styles.banner}>
          <View style={styles.bannerCircle} />
          <Text style={styles.bannerLabel}>
            PURE WATER COLLECTION
          </Text>
          <Text style={styles.bannerTitle}>
            A Better Way
            {'\n'}To Live Healthy.
          </Text>
          <Text style={styles.bannerDescription}>
            Discover premium water solutions
            {'\n'}for your home and family.
          </Text>

          <TouchableOpacity
            style={styles.shopButton}
            onPress={scrollToProducts}
          >
            <Text style={styles.shopButtonText}>
              Explore Products  →
            </Text>
          </TouchableOpacity>

          <Text style={styles.bannerWater}>💧</Text>
        </View>

        {/* BENEFITS */}
        <View style={styles.benefits}>
          <View style={styles.benefitItem}>
            <Text style={styles.benefitIcon}>🚚</Text>
            <Text style={styles.benefitText}>Fast Delivery</Text>
          </View>
          <View style={styles.benefitItem}>
            <Text style={styles.benefitIcon}>🛡️</Text>
            <Text style={styles.benefitText}>Quality Products</Text>
          </View>
          <View style={styles.benefitItem}>
            <Text style={styles.benefitIcon}>💧</Text>
            <Text style={styles.benefitText}>Pure Water</Text>
          </View>
        </View>

        {/* CATEGORIES */}
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionEyebrow}>FIND YOUR NEED</Text>
            <Text style={styles.sectionTitle}>
              Shop by Category
            </Text>
          </View>
          <TouchableOpacity onPress={() => setSelectedCategory('All')}>
            <Text style={styles.seeAll}>View all →</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryList}
        >
          {categories.map((category) => (
            <TouchableOpacity
              key={category}
              onPress={() => {
                setSelectedCategory(category);
                scrollToProducts();
              }}
              style={[
                styles.categoryButton,
                selectedCategory === category &&
                  styles.categoryButtonActive,
              ]}
            >
              <Text
                style={[
                  styles.categoryText,
                  selectedCategory === category &&
                    styles.categoryTextActive,
                ]}
              >
                {category === 'All' ? '✦  ' : ''}
                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* PRODUCTS */}
        <View
          style={styles.sectionHeader}
          onLayout={(event) => {
            productSectionY.current = event.nativeEvent.layout.y;
          }}
        >
          <View>
            <Text style={styles.sectionEyebrow}>
              OUR BEST COLLECTION
            </Text>
            <Text style={styles.sectionTitle}>
              Featured Products
            </Text>
          </View>
          <Text style={styles.productCount}>
            {filteredProducts.length} Products
          </Text>
        </View>

        <View style={styles.productGrid}>
          {filteredProducts.map((product) => (
            <View key={product.id} style={styles.productCard}>
              <View style={styles.imageContainer}>
                <Image
                  source={{ uri: product.image }}
                  style={styles.productImage}
                  resizeMode="cover"
                />
                <View style={styles.ratingBadge}>
                  <Text style={styles.ratingText}>
                    ★ {product.rating}
                  </Text>
                </View>
              </View>

              <View style={styles.productInfo}>
                <Text style={styles.productCategory}>
                  {product.category.toUpperCase()}
                </Text>
                <Text style={styles.productName}>
                  {product.name}
                </Text>

                <View style={styles.priceRow}>
                  <Text style={styles.price}>
                    {formatPrice(product.price)}
                  </Text>
                  <Text style={styles.oldPrice}>
                    {formatPrice(product.oldPrice)}
                  </Text>
                </View>

                <TouchableOpacity
                  style={styles.addButton}
                  onPress={() => addToCart(product.name)}
                >
                  <Text style={styles.addButtonText}>
                    + Add to Cart
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>

        {filteredProducts.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>🔍</Text>
            <Text style={styles.emptyTitle}>
              No products found
            </Text>
            <Text style={styles.emptyDescription}>
              Try another search or category.
            </Text>
            <TouchableOpacity
              onPress={() => {
                setSearch('');
                setSelectedCategory('All');
              }}
              style={styles.resetButton}
            >
              <Text style={styles.resetButtonText}>
                Show All Products
              </Text>
            </TouchableOpacity>
          </View>
        )}

        {/* PROMOTION */}
        <View style={styles.promoCard}>
          <Text style={styles.promoIcon}>💧</Text>
          <View style={styles.promoContent}>
            <Text style={styles.promoTitle}>
              Healthy Living Starts With Pure Water
            </Text>
            <Text style={styles.promoDescription}>
              Find the right water solution for your family.
            </Text>
          </View>
        </View>

        {/* FOOTER */}
        <View style={styles.footer}>
          <Text style={styles.footerBrand}>CalifncoWater.</Text>
          <Text style={styles.footerTagline}>
            Bringing pure and healthy water to every home.
          </Text>
          <Text style={styles.copyright}>
            © 2026 CalifncoWater. All rights reserved.
          </Text>
        </View>
      </ScrollView>

      {/* BOTTOM NAVIGATION */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navIconActive}>⌂</Text>
          <Text style={styles.navTextActive}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          onPress={scrollToProducts}
        >
          <Text style={styles.navIcon}>▦</Text>
          <Text style={styles.navText}>Products</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          onPress={openCart}
        >
          <Text style={styles.navIcon}>🛒</Text>
          <Text style={styles.navText}>Cart ({cartCount})</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          onPress={openProfile}
        >
          <Text style={styles.navIcon}>♙</Text>
          <Text style={styles.navText}>Profile</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F8FC',
  },
  header: {
    paddingHorizontal: 22,
    paddingTop: 14,
    paddingBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  brand: {
    fontSize: 26,
    fontWeight: '900',
    color: '#103B5C',
    letterSpacing: -1,
  },
  brandHighlight: {
    color: '#0789D4',
  },
  tagline: {
    color: '#8091A3',
    fontSize: 11,
    marginTop: 3,
    letterSpacing: 0.5,
  },
  cartButton: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: '#E3F2FC',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cartIcon: {
    fontSize: 21,
  },
  cartBadge: {
    position: 'absolute',
    top: -5,
    right: -5,
    backgroundColor: '#F36B55',
    width: 19,
    height: 19,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cartBadgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '800',
  },
  locationRow: {
    marginHorizontal: 22,
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationIcon: {
    fontSize: 18,
    marginRight: 9,
  },
  locationLabel: {
    color: '#91A0AF',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1,
  },
  locationText: {
    color: '#294A63',
    fontSize: 12,
    fontWeight: '700',
    marginTop: 2,
  },
  searchBox: {
    marginHorizontal: 20,
    marginTop: 17,
    height: 52,
    borderRadius: 15,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    elevation: 2,
  },
  searchIcon: {
    fontSize: 27,
    color: '#0789D4',
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    color: '#294A63',
    fontSize: 13,
  },
  clearSearch: {
    color: '#718096',
    fontSize: 17,
    padding: 5,
  },
  banner: {
    marginHorizontal: 20,
    marginTop: 22,
    padding: 23,
    minHeight: 245,
    borderRadius: 23,
    backgroundColor: '#075487',
    overflow: 'hidden',
    justifyContent: 'center',
  },
  bannerCircle: {
    position: 'absolute',
    width: 210,
    height: 210,
    borderRadius: 110,
    backgroundColor: '#0875AE',
    right: -75,
    top: -65,
  },
  bannerLabel: {
    color: '#8EDCFF',
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 2,
  },
  bannerTitle: {
    color: '#FFFFFF',
    fontSize: 31,
    lineHeight: 37,
    fontWeight: '900',
    marginTop: 13,
  },
  bannerDescription: {
    color: '#D5ECF9',
    fontSize: 12,
    lineHeight: 19,
    marginTop: 9,
  },
  shopButton: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 17,
    paddingVertical: 12,
    borderRadius: 11,
    alignSelf: 'flex-start',
    marginTop: 17,
  },
  shopButtonText: {
    color: '#075487',
    fontSize: 12,
    fontWeight: '800',
  },
  bannerWater: {
    position: 'absolute',
    right: 25,
    bottom: 25,
    fontSize: 60,
    opacity: 0.8,
  },
  benefits: {
    marginHorizontal: 20,
    marginTop: 17,
    paddingVertical: 15,
    paddingHorizontal: 7,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    flexDirection: 'row',
    justifyContent: 'space-around',
    elevation: 1,
  },
  benefitItem: {
    alignItems: 'center',
    flex: 1,
  },
  benefitIcon: {
    fontSize: 21,
  },
  benefitText: {
    fontSize: 9,
    color: '#52677D',
    fontWeight: '700',
    marginTop: 6,
    textAlign: 'center',
  },
  sectionHeader: {
    marginHorizontal: 21,
    marginTop: 27,
    marginBottom: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  sectionEyebrow: {
    fontSize: 9,
    color: '#0789D4',
    fontWeight: '900',
    letterSpacing: 1.5,
    marginBottom: 5,
  },
  sectionTitle: {
    fontSize: 20,
    color: '#163D5A',
    fontWeight: '900',
    letterSpacing: -0.5,
  },
  seeAll: {
    color: '#0789D4',
    fontSize: 11,
    fontWeight: '800',
    paddingBottom: 3,
  },
  categoryList: {
    paddingHorizontal: 16,
    paddingBottom: 3,
  },
  categoryButton: {
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    paddingHorizontal: 19,
    paddingVertical: 11,
    marginHorizontal: 5,
    borderWidth: 1,
    borderColor: '#E5EDF4',
  },
  categoryButtonActive: {
    backgroundColor: '#087FC1',
    borderColor: '#087FC1',
  },
  categoryText: {
    color: '#61768A',
    fontSize: 11,
    fontWeight: '700',
  },
  categoryTextActive: {
    color: '#FFFFFF',
  },
  productCount: {
    color: '#8797A7',
    fontSize: 10,
    fontWeight: '700',
    paddingBottom: 4,
  },
  productGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
  },
  productCard: {
    width: '48.5%',
    backgroundColor: '#FFFFFF',
    borderRadius: 17,
    marginBottom: 14,
    overflow: 'hidden',
    elevation: 2,
  },
  imageContainer: {
    position: 'relative',
    backgroundColor: '#EAF4FB',
  },
  productImage: {
    width: '100%',
    height: 145,
  },
  ratingBadge: {
    position: 'absolute',
    top: 10,
    right: 9,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 8,
  },
  ratingText: {
    color: '#D68B17',
    fontSize: 10,
    fontWeight: '800',
  },
  productInfo: {
    padding: 11,
  },
  productCategory: {
    fontSize: 8,
    color: '#0789D4',
    fontWeight: '900',
    letterSpacing: 1,
  },
  productName: {
    color: '#25465F',
    fontSize: 12,
    fontWeight: '800',
    marginTop: 6,
    minHeight: 34,
    lineHeight: 17,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    marginTop: 9,
    gap: 6,
  },
  price: {
    color: '#087FC1',
    fontSize: 15,
    fontWeight: '900',
  },
  oldPrice: {
    color: '#9BA9B6',
    fontSize: 9,
    textDecorationLine: 'line-through',
  },
  addButton: {
    backgroundColor: '#087FC1',
    paddingVertical: 11,
    borderRadius: 10,
    marginTop: 12,
    alignItems: 'center',
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '800',
  },
  emptyState: {
    alignItems: 'center',
    padding: 35,
  },
  emptyIcon: {
    fontSize: 36,
  },
  emptyTitle: {
    fontSize: 17,
    color: '#163D5A',
    fontWeight: '800',
    marginTop: 10,
  },
  emptyDescription: {
    fontSize: 12,
    color: '#8293A5',
    marginTop: 5,
  },
  resetButton: {
    backgroundColor: '#087FC1',
    paddingHorizontal: 18,
    paddingVertical: 11,
    borderRadius: 10,
    marginTop: 15,
  },
  resetButtonText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '800',
  },
  promoCard: {
    marginHorizontal: 20,
    marginTop: 17,
    padding: 18,
    borderRadius: 17,
    backgroundColor: '#DFF2FC',
    flexDirection: 'row',
    alignItems: 'center',
  },
  promoIcon: {
    fontSize: 35,
    marginRight: 14,
  },
  promoContent: {
    flex: 1,
  },
  promoTitle: {
    color: '#164968',
    fontSize: 13,
    fontWeight: '900',
  },
  promoDescription: {
    color: '#58758B',
    fontSize: 10,
    lineHeight: 15,
    marginTop: 5,
  },
  footer: {
    alignItems: 'center',
    paddingTop: 30,
    paddingBottom: 25,
  },
  footerBrand: {
    color: '#087FC1',
    fontSize: 20,
    fontWeight: '900',
  },
  footerTagline: {
    color: '#8293A5',
    fontSize: 10,
    marginTop: 7,
  },
  copyright: {
    color: '#A1AFBB',
    fontSize: 9,
    marginTop: 16,
  },
  bottomNav: {
    height: 66,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E8EEF4',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  navItem: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  navIconActive: {
    color: '#087FC1',
    fontSize: 23,
    fontWeight: '900',
  },
  navIcon: {
    color: '#8394A5',
    fontSize: 21,
  },
  navTextActive: {
    color: '#087FC1',
    fontSize: 9,
    fontWeight: '900',
    marginTop: 3,
  },
  navText: {
    color: '#8394A5',
    fontSize: 9,
    fontWeight: '600',
    marginTop: 3,
  },
});
