import { Ionicons } from '@expo/vector-icons';
import { FlatList, Image, StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../../context/ThemeContext';

const DATA = [
  { id: '1', title: 'Paris', image: 'https://picsum.photos/200/300?random=1' },
  { id: '2', title: 'New York', image: 'https://picsum.photos/200/300?random=2' },
  { id: '3', title: 'Tokyo', image: 'https://picsum.photos/200/300?random=3' },
  { id: '4', title: 'Londres', image: 'https://picsum.photos/200/300?random=4' },
  { id: '5', title: 'Rome', image: 'https://picsum.photos/200/300?random=5' },
  { id: '6', title: 'Barcelone', image: 'https://picsum.photos/200/300?random=6' },
];

export default function ExploreScreen() {
  const { colors } = useTheme();

  const renderItem = ({ item }) => (
    <View style={[styles.item, { backgroundColor: colors.card }]}>
      <Image source={{ uri: item.image }} style={styles.image} />
      <Text style={[styles.itemTitle, { color: colors.text }]}>{item.title}</Text>
      <Ionicons name="heart-outline" size={24} color={colors.text} style={styles.icon} />
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <FlatList
        data={DATA}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        numColumns={2}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  list: {
    padding: 8,
  },
  item: {
    flex: 1,
    margin: 8,
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  image: {
    width: '100%',
    height: 150,
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: '600',
    padding: 12,
  },
  icon: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(255,255,255,0.8)',
    borderRadius: 20,
    padding: 4,
  },
});