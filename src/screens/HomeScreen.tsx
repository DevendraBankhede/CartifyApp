import { Pressable, StyleSheet, Text, View } from 'react-native';
import CreateScreen from './CreateScreen';
import AllItems from './AllItems';
import { useState } from 'react';
import type { StockItem } from '../types';

const HomeScreen = () => {
  const [view, setview] = useState<0 | 1 | 2>(0);
  const [data, setdata] = useState<StockItem[]>([
    { id: 1, name: 'Wheat', stock: 5, unit: 'kg' },
    { id: 2, name: 'Rice', stock: 21, unit: 'kg' },
    { id: 3, name: 'Basmati Rice', stock: 5, unit: 'kg' },
    { id: 4, name: 'Pulse', stock: 40, unit: 'kg' },
    { id: 5, name: 'Corn', stock: 5, unit: 'kg' },
    { id: 6, name: 'Dall', stock: 30, unit: 'kg' },
    { id: 7, name: 'Salt', stock: 5, unit: 'kg' },
    { id: 8, name: 'Aataa', stock: 25, unit: 'kg' },
  ]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Dashboard</Text>
      <View style={styles.buttonContainer}>
        <Pressable
          hitSlop={6}
          style={[styles.button, view === 0 ? styles.activeButton : null]}
          onPress={() => setview(0)}
        >
          <Text style={[styles.btnText, view === 0 ? styles.activeBtnText : null]}>
            All items
          </Text>
        </Pressable>

        <Pressable
          hitSlop={6}
          style={[styles.button, view === 1 ? styles.activeButton : null]}
          onPress={() => setview(1)}
        >
          <Text style={[styles.btnText, view === 1 ? styles.activeBtnText : null]}>
            Low Stock
          </Text>
        </Pressable>

        <Pressable
          hitSlop={6}
          style={[styles.button, view === 2 ? styles.activeButton : null]}
          onPress={() => setview(2)}
        >
          <Text style={[styles.btnText, view === 2 ? styles.activeBtnText : null]}>
            Create
          </Text>
        </Pressable>
      </View>
      {view === 0 && <AllItems data={data} />}
      {view === 1 && <AllItems data={data.filter(item => item.stock < 20)} />}
      {view === 2 && <CreateScreen data={data} setdata={setdata} />}
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#ffffff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  buttonContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginVertical: 10,
  },
  button: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 50,
    borderWidth: 0.8,
    borderColor: '#72C37AFF',
    minHeight: 36,
    justifyContent: 'center',
  },
  activeButton: {
    backgroundColor: '#72C37AFF',
  },
  btnText: {
    color: 'green',
    fontSize: 13,
  },
  activeBtnText: {
    color: 'white',
  },
});
