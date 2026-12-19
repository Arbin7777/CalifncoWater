
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function CartScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>My Cart 🛒</Text>
          <Text style={styles.subtitle}>
            Your selected products
          </Text>
        </View>

        <View style={styles.emptyCard}>
          <Text style={styles.emptyIcon}>🛍️</Text>
          <Text style={styles.emptyTitle}>Your cart is empty</Text>
          <Text style={styles.emptyText}>
            You haven't added any products yet.
            Explore our collection and find what you need.
          </Text>

          <TouchableOpacity
            style={styles.shopButton}
            onPress={() => {}}
          >
            <Text style={styles.shopButtonText}>
              Continue Shopping
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>Why shop with us?</Text>
          <Text style={styles.infoText}>🚚  Reliable delivery</Text>
          <Text style={styles.infoText}>🛡️  Quality products</Text>
          <Text style={styles.infoText}>💧  Pure water solutions</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F8FC',
  },
  header: {
    padding: 22,
    paddingTop: 30,
  },
  title: {
    fontSize: 27,
    fontWeight: '900',
    color: '#103B5C',
  },
  subtitle: {
    fontSize: 13,
    color: '#8293A5',
    marginTop: 6,
  },
  emptyCard: {
    backgroundColor: '#FFFFFF',
    margin: 20,
    padding: 28,
    borderRadius: 20,
    alignItems: 'center',
    elevation: 2,
  },
  emptyIcon: {
    fontSize: 65,
    marginBottom: 15,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '900',
    color: '#163D5A',
  },
  emptyText: {
    textAlign: 'center',
    color: '#8293A5',
    fontSize: 13,
    lineHeight: 21,
    marginTop: 10,
  },
  shopButton: {
    backgroundColor: '#087FC1',
    paddingHorizontal: 25,
    paddingVertical: 14,
    borderRadius: 12,
    marginTop: 22,
  },
  shopButtonText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 13,
  },
  infoCard: {
    backgroundColor: '#E1F2FC',
    marginHorizontal: 20,
    padding: 20,
    borderRadius: 17,
    marginBottom: 30,
  },
  infoTitle: {
    color: '#164968',
    fontSize: 16,
    fontWeight: '900',
    marginBottom: 12,
  },
  infoText: {
    color: '#526F85',
    fontSize: 13,
    marginTop: 9,
  },
});
