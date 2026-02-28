import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Header from '@/components/layout/Header';
import { SaleBanner } from '@/components/home/SaleBanner';
import { SectionHeader } from '@/components/home/SectionHeader';
import { ProductCard } from '@/components/home/ProductCard';
import Colors from '@/constants/colors';

export default function HomeScreen() {
  const insets = useSafeAreaInsets();

  const products = [
    {
      id: 1,
      title: 'T-Shirt Men Black Grey Allover Printed Round Neck',
      category: 'T-Shirt',
      description: 'Men Black Grey Allover Printed Round Neck...',
      oldPrice: 30.15,
      newPrice: 25.15,
      discount: '32%',
    },
    {
      id: 2,
      title: 'Jacket Men Black Grey Allover Printed Round Neck',
      category: 'Jacket',
      description: 'Men Black Grey Allover Printed Round Neck...',
      oldPrice: 25.13,
      newPrice: 18.50,
      discount: '32%',
    },
  ];

  return (
    <View style={[styles.container, { }]}>
      <Header />
      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <SaleBanner />

        <SectionHeader title="Most Popular" onSeeMore={() => console.log('See more')} />

        <View style={styles.productsGrid}>
          {products.map((product) => (
            <ProductCard
              key={product.id}
              title={product.title}
              category={product.category}
              description={product.description}
              oldPrice={product.oldPrice}
              newPrice={product.newPrice}
              discount={product.discount}
              onPress={() => console.log('Product pressed', product.id)}
            />
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundWhite,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  productsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
});