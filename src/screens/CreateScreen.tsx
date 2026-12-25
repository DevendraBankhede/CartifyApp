import { useState } from 'react';
import type { Dispatch, SetStateAction } from 'react';
import {
  FlatList,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import type { StockItem } from '../types';

interface CreateScreenProps {
  data: StockItem[];
  setdata: Dispatch<SetStateAction<StockItem[]>>;
}

interface FormErrors {
  itemName?: string;
  stockAmt?: string;
}

const CreateScreen = ({ data, setdata }: CreateScreenProps) => {
  const [itemName, setItemName] = useState<string>('');
  const [stockAmt, setstockAmt] = useState<string>('');
  const [isEdit, setisEdit] = useState<boolean>(false);
  const [editItemid, seteditItemId] = useState<number | null>(null);
  const [errors, setErrors] = useState<FormErrors>({});

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    const trimmedName = itemName.trim();
    const trimmedStock = stockAmt.trim();

    if (!trimmedName) {
      newErrors.itemName = 'Item name is required';
    } else if (!/^[a-zA-Z\s]+$/.test(trimmedName)) {
      newErrors.itemName = 'Only letters are allowed';
    }

    if (!trimmedStock) {
      newErrors.stockAmt = 'Stock amount is required';
    } else if (!/^\d+$/.test(trimmedStock)) {
      newErrors.stockAmt = 'Only numbers are allowed';
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const addItemHandler = (): void => {
    if (!validateForm()) return;

    const newItem: StockItem = {
      id: Date.now(),
      name: itemName.trim(),
      stock: Number(stockAmt.trim()),
    };

    setdata(prevData => [...prevData, newItem]);
    setItemName('');
    setstockAmt('');
    setisEdit(false);
    seteditItemId(null);
    Keyboard.dismiss();
  };

  const deleteItemHandler = (id: number): void => {
    setdata(prevData => prevData.filter(item => item.id !== id));

    if (editItemid === id) {
      setisEdit(false);
      seteditItemId(null);
      setItemName('');
      setstockAmt('');
      setErrors({});
    }
  };

  const editItemHandler = (item: StockItem): void => {
    setisEdit(true);
    setItemName(item.name);
    setstockAmt(item.stock.toString());
    seteditItemId(item.id);
    setErrors({});
  };

  const updateItemHandler = (): void => {
    if (!validateForm()) return;

    setdata(prevData =>
      prevData.map(item =>
        item.id === editItemid
          ? { ...item, name: itemName.trim(), stock: Number(stockAmt.trim()) }
          : item,
      ),
    );
    setItemName('');
    setstockAmt('');
    setisEdit(false);
    seteditItemId(null);
    Keyboard.dismiss();
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <TextInput
        placeholder="Enter an item name..."
        placeholderTextColor="#999"
        style={styles.input}
        value={itemName}
        onChangeText={item => {
          setItemName(item);
          if (errors.itemName) {
            setErrors(prev => ({ ...prev, itemName: '' }));
          }
        }}
      />
      {errors.itemName ? (
        <Text style={styles.errorText}>{errors.itemName}</Text>
      ) : null}

      <TextInput
        placeholder="Enter stock amount..."
        placeholderTextColor="#999"
        style={styles.input}
        value={stockAmt}
        onChangeText={item => {
          setstockAmt(item);
          if (errors.stockAmt) {
            setErrors(prev => ({ ...prev, stockAmt: '' }));
          }
        }}
        keyboardType="number-pad"
      />
      {errors.stockAmt ? (
        <Text style={styles.errorText}>{errors.stockAmt}</Text>
      ) : null}

      <Pressable
        style={styles.addbutton}
        onPress={() => (isEdit ? updateItemHandler() : addItemHandler())}
      >
        <Text style={styles.btnText}>
          {isEdit ? 'EDIT ITEM IN STOCK' : 'ADD ITEM IN STOCK'}
        </Text>
      </Pressable>

      <View style={styles.listContainer}>
        <Text style={styles.headingText}>All Items in the stock</Text>

        <FlatList
          data={data}
          keyExtractor={item => item.id.toString()}
          keyboardShouldPersistTaps="handled"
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
              <View style={styles.actionsContainer}>
                <Text style={styles.ItemText}>
                  {item.unit ? `${item.stock} ${item.unit}` : item.stock}
                </Text>

                <Pressable
                  hitSlop={8}
                  style={styles.actionBtn}
                  onPress={() => editItemHandler(item)}
                >
                  <Text style={styles.ItemText}>Edit</Text>
                </Pressable>

                <Pressable
                  hitSlop={8}
                  style={styles.actionBtn}
                  onPress={() => deleteItemHandler(item.id)}
                >
                  <Text style={styles.deleteText}>Delete</Text>
                </Pressable>
              </View>
            </View>
          )}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            <Text style={styles.emptyText}>No items in stock</Text>
          }
        />
      </View>
    </KeyboardAvoidingView>
  );
};

export default CreateScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingVertical: 12,
    gap: 10,
  },
  input: {
    borderWidth: 1.5,
    borderColor: '#72C37AFF',
    backgroundColor: '#ffffff',
    color: '#333',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 7,
  },
  addbutton: {
    backgroundColor: '#7257C8',
    paddingHorizontal: 15,
    paddingVertical: 12,
    minHeight: 46,
    borderRadius: 7,
    justifyContent: 'center',
    alignItems: 'center',
  },
  btnText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 15,
  },
  listContainer: {
    flex: 1,
    marginTop: 10,
  },
  headingText: {
    fontWeight: '500',
    fontSize: 16,
    color: '#333',
    marginVertical: 10,
  },
  itemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 10,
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
  actionsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flexShrink: 0,
  },
  actionBtn: {
    paddingVertical: 4,
    paddingHorizontal: 6,
  },
  ItemText: {
    fontWeight: '400',
    fontSize: 15,
    color: '#333',
  },
  deleteText: {
    fontWeight: '400',
    fontSize: 15,
    color: '#B71C1C',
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
  errorText: {
    color: 'red',
    fontSize: 12,
  },
});
