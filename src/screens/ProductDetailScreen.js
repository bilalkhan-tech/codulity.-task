import React, { useContext } from 'react';
import { View, Text, Image, ScrollView, TouchableOpacity } from 'react-native';
import { FavoritesContext } from '../context/FavoritesContext';
import styles from '../styles';

const ProductDetailScreen = ({ route }) => {
  const { product } = route.params;
  const { favorites, toggleFavorite } = useContext(FavoritesContext);
  const isFav = favorites.some((f) => f.id === product.id);

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: product.image }} style={styles.detailImage} />
      <Text style={styles.detailTitle}>{product.title}</Text>
      <Text style={styles.detailPrice}>${product.price}</Text>
      <TouchableOpacity onPress={() => toggleFavorite(product)}>
        <Text style={styles.heart}>{isFav ? '❤️ Remove Favorite' : '🤍 Add to Favorites'}</Text>
      </TouchableOpacity>
      <Text style={styles.detailDesc}>{product.description}</Text>
    </ScrollView>
  );
};

export default ProductDetailScreen;
