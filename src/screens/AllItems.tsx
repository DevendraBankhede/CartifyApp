import { FlatList, StyleSheet, Text, View } from 'react-native';
import type { StockItem } from '../types';

interface AllItemsProps {
  data: StockItem[];
}

const AllItems = ({ data }: AllItemsProps) => {
  return (
    <View style={styles.container}>
      <View style={styles.headingContainer}>
        <Text style={styles.headingText}>Items</Text>
        <Text style={styles.headingText}>Quantity</Text>
      </View>

      <FlatList
        data={data}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <View
            style={[
              styles.itemContainer,
              item.stock < 20 ? styles.lowStock : styles.inStock,
            ]}
          >
            <Text style={styles.itemName} numberOfLines={2}>
              {item.name}
            </Text>
            <Text style={styles.ItemText}>
              {item.unit ? `${item.stock} ${item.unit}` : item.stock}
            </Text>
          </View>
        )}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No items found</Text>
        }
      />
    </View>
  );
};

export default AllItems;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headingContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  headingText: {
    fontWeight: '500',
    fontSize: 16,
    color: '#333',
  },
  itemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderRadius: 7,
  },
  lowStock: {
    backgroundColor: '#FFCCCC',
  },
  inStock: {
    backgroundColor: '#D7F6BFFF',
  },
  itemName: {
    fontWeight: '400',
    fontSize: 15,
    color: '#333',
    flex: 1,
    marginRight: 12,
  },
  ItemText: {
    fontWeight: '400',
    fontSize: 15,
    color: '#333',
    flexShrink: 0,
  },
  listContent: {
    gap: 10,
    paddingBottom: 16,
  },
  emptyText: {
    textAlign: 'center',
    color: '#666',
    fontSize: 14,
    marginTop: 20,
  },
});
