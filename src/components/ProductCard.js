import React, { useContext } from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { FavoritesContext } from '../context/FavoritesContext';
import styles from '../styles';

const ProductCard = ({ product, onPress }) => {
  const { favorites, toggleFavorite } = useContext(FavoritesContext);
  const isFav = favorites.some((f) => f.id === product.id);

  return (
    <TouchableOpacity onPress={onPress} style={styles.card}>
      <Image source={{ uri: product.image }} style={styles.image} />
      <Text style={styles.title}>{product.title}</Text>
      <Text style={styles.price}>${product.price}</Text>
      <TouchableOpacity onPress={() => toggleFavorite(product)}>
        <Text style={styles.heart}>{isFav ? '❤️' : '🤍'}</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
};

export default ProductCard;
