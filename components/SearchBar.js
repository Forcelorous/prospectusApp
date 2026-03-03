import * as React from 'react';
import { View, StyleSheet } from 'react-native';
import { Searchbar } from 'react-native-paper';

export default function SearchBarComponent({ onSearch }) {
  const [query, setQuery] = React.useState('');

  const handleChange = (text) => {
    setQuery(text);
    if (onSearch) {
      onSearch(text); // Pass search text back to parent
    }
  };

  return (
    <View style={styles.container}>
      <Searchbar
        placeholder="Search courses, faculties..."
        onChangeText={handleChange}
        value={query}
        style={styles.searchBar}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    margin: 10,
  },
  searchBar: {
    borderRadius: 10,
    elevation: 2, // subtle shadow
  },
});
