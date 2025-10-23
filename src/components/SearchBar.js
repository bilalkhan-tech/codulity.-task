import React from 'react';
import { View, TextInput } from 'react-native';
import styles from '../styles';

const SearchBar = ({ value, onChange }) => {
  return (
    <View style={styles.searchContainer}>
      <TextInput
        placeholder="Search products..."
        value={value}
        onChangeText={onChange}
        style={styles.searchInput}
      />
    </View>
  );
};

export default SearchBar;
