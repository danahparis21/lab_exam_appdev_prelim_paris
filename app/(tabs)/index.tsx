import React, { useState } from 'react';
import {
  Image, Platform, TouchableWithoutFeedback, SafeAreaView,
  StyleSheet, View, ScrollView, Text, Button, TextInput,
  TouchableOpacity, Alert
} from 'react-native';

// need to define types
interface Expense {
  id: number;
  name: string;
  amount: number;
  category: string;
  icon: string;
}

export default function HomeScreen() {
  // ---------- example ni sir ehehe ----------
  const [expenses, setExpenses] = useState<Expense[]>([
    { id: 1, name: 'Jollibee Lunch', amount: 180.00, category: 'Food', icon: '🍟' },
    { id: 2, name: 'Angkas Ride', amount: 95.00, category: 'Transpo', icon: '🚗' },
    { id: 3, name: 'Meralco Bill', amount: 95.00, category: 'Bills', icon: '💶' },
  ]);

  const [currentFilter, setCurrentFilter] = useState<string>('All');
  const [itemName, setItemName] = useState<string>('');
  const [itemAmount, setItemAmount] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Food');

  // categories for chips & buttons
  const categories: string[] = ['All', 'Food', 'Transpo', 'Bills'];

  // to filter the expenses 
  const getFilteredExpenses = (): Expense[] => {
    if (currentFilter === 'All') return expenses;
    return expenses.filter((exp: Expense) => exp.category === currentFilter);
  };

  const getTotal = (): number => {
    const filtered: Expense[] = getFilteredExpenses();
    return filtered.reduce((sum: number, exp: Expense) => sum + exp.amount, 0);
  };

  // ---------- add expense ----------
  const handleAddExpense = (): void => {
    const name: string = itemName.trim();
    const amount: number = parseFloat(itemAmount);

    if (!name) {
      Alert.alert('Error', 'Please enter an item name.');
      return;
    }
    if (isNaN(amount) || amount <= 0) {
      Alert.alert('Error', 'Please enter a valid positive amount.');
      return;
    }

    const newExpense: Expense = {
      id: Date.now(), // simple unique id
      name: name,
      amount: amount,
      category: selectedCategory,
      icon: getCategoryIcon(selectedCategory),
    };

    setExpenses((prev: Expense[]) => [...prev, newExpense]);
    setItemName('');
    setItemAmount('');
    // keep selected category as is
  };

  // delete expense 
  const handleDelete = (id: number): void => {
    setExpenses((prev: Expense[]) => prev.filter((exp: Expense) => exp.id !== id));
  };

  // get icon for category
  const getCategoryIcon = (category: string): string => {
    switch (category) {
      case 'Food': return '🍟';
      case 'Transpo': return '🚗';
      case 'Bills': return '💶';
      default: return '📌';
    }
  };

  // ---------- render ----------
  const filteredExpenses: Expense[] = getFilteredExpenses();
  const total: number = getTotal();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.appTitle}>My Expense Tracker</Text>
      </View>

      <ScrollView>
        {/* Total card */}
        <View style={styles.totalCard}>
          <Text style={styles.totalLabel}> TOTAL (ALL) </Text>
          <Text style={styles.totalAmount}> ₱{total} </Text>
        </View>

        {/* Transaction form */}
        <View style={styles.formCard}>
          <TextInput
            placeholder='Item (Baon, Pamasahe)'
            style={styles.inputItem}
            value={itemName}
            onChangeText={setItemName}
          />
          <TextInput
            placeholder='Amount (₱)'
            style={styles.inputAmount}
            keyboardType='numeric'
            value={itemAmount}
            onChangeText={setItemAmount}
          />

          <Text style={styles.categoryTitle}>SELECT CATEGORY</Text>

          <View style={styles.categoryContainer}>
            {['Food', 'Transpo', 'Bills'].map((cat: string) => (
              <TouchableOpacity
                key={cat}
                style={selectedCategory === cat ? styles.categoryButtonActive : styles.categoryButton}
                onPress={() => setSelectedCategory(cat)}
              >
                <Text style={selectedCategory === cat ? styles.categoryButtonActiveText : styles.categoryButtonText}>
                  {cat}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <TouchableOpacity style={styles.addButton} onPress={handleAddExpense}>
            <Text style={styles.addButtonText}>+ Add Expense</Text>
          </TouchableOpacity>
        </View>

        {/* Filter chips - black when selected */}
        <View style={styles.categoryChips}>
          {categories.map((cat: string) => (
            <TouchableOpacity
              key={cat}
              style={[
                styles.chipButton,
                currentFilter === cat && styles.chipButtonActive
              ]}
              onPress={() => setCurrentFilter(cat)}
            >
              <Text style={[
                styles.chipText,
                currentFilter === cat && styles.chipTextActive
              ]}>
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Expense list */}
        <View style={styles.expenseList}>
          {filteredExpenses.length === 0 ? (
            <Text style={styles.emptyText}>No expenses in this category</Text>
          ) : (
            filteredExpenses.map((exp: Expense) => (
              <View key={exp.id} style={styles.expenseContainer}>
                <Text style={styles.expenseIcon}>{exp.icon || '📌'}</Text>
                <View style={styles.nameCategory}>
                  <Text style={styles.expenseName}>{exp.name}</Text>
                  <Text style={styles.expenseCategory}>{exp.category}</Text>
                </View>
                <Text style={styles.expenseAmount}>₱{exp.amount.toFixed(2)}</Text>
                <TouchableOpacity onPress={() => handleDelete(exp.id)}>
                  <Text style={styles.deleteIcon}>❌</Text>
                </TouchableOpacity>
              </View>
            ))
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, backgroundColor: '#f3f4f6'
  },
  header: {
    backgroundColor: '#1f2937',
    padding: 15,
  },
  appTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#fff',
  },
  totalCard: {
    backgroundColor: '#10b981',
    borderRadius: 14,
    margin: 15,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.4,
    shadowRadius: 4,
    elevation: 3,
    alignItems: 'flex-start',
    justifyContent: 'center',
    gap: 10
  },
  totalLabel: {
    color: '#e6fffa',
    fontSize: 14
  },
  totalAmount: {
    color: '#fff',
    fontSize: 30,
    fontWeight: '800'
  },
  formCard: {
    backgroundColor: '#fff',
    borderRadius: 14,
    margin: 15,
    padding: 20,
    elevation: 3,
    alignItems: 'flex-start',
    justifyContent: 'center',
    gap: 10
  },
  inputItem: {
    backgroundColor: '#f9fafb',
    borderColor: '#d1d5db',
    borderRadius: 14,
    padding: 15,
    paddingHorizontal: 15,
    width: "100%",
    borderWidth: 1,
    fontSize: 14,
  },
  inputAmount: {
    backgroundColor: '#f9fafb',
    borderColor: '#d1d5db',
    borderRadius: 14,
    padding: 15,
    paddingHorizontal: 15,
    width: "100%",
    borderWidth: 1,
    fontSize: 14,
  },
  categoryTitle: {
    fontWeight: '600',
    color: '#1f2937'
  },
  categoryContainer: {
    flexDirection: 'row',
    gap: 6,
    width: '90%',
  },
  categoryButton: {
    backgroundColor: '#ffffff',
    borderRadius: 15,
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderWidth: 1,
    borderColor: '#d1d5db'
  },
  categoryButtonActive: {
    backgroundColor: '#3b82f6',
    borderRadius: 15,
    paddingVertical: 12,
    paddingHorizontal: 35,
  },
  categoryButtonText: {
    color: 'black'
  },
  categoryButtonActiveText: {
    color: 'white'
  },
  addButton: {
    backgroundColor: '#1f2937',
    borderRadius: 10,
    paddingVertical: 15,
    paddingHorizontal: 18,
    width: '100%',
    alignItems: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontWeight: '700',
  },
  categoryChips: {
    flexDirection: 'row',
    gap: 6,
    marginTop: 5,
    alignItems: 'center',
    justifyContent: 'flex-start',
    marginHorizontal: 15
  },
  chipButton: {
    backgroundColor: '#d1d5db',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  chipButtonActive: {
    backgroundColor: '#1f2937', // black when selected
    borderColor: '#1f2937',
  },
  chipText: {
    color: '#1f2937',
    fontWeight: '400',
  },
  chipTextActive: {
    color: '#ffffff', // white text on black chip
  },
  expenseList: {
    flexDirection: 'column',
    gap: 6,
    width: '100%',
    marginTop: 5,
    padding: 15,
  },
  expenseContainer: {
    backgroundColor: '#fff',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
    borderRadius: 15,
    gap: 10
  },
  expenseIcon: {
    fontSize: 28
  },
  nameCategory: {
    flex: 1
  },
  expenseName: {
    fontSize: 15,
    fontWeight: '600',
  },
  expenseCategory: {
    fontSize: 12,
    color: '#9ca3af'
  },
  expenseAmount: {
    fontSize: 18,
    fontWeight: '600',
    color: '#dc2626'
  },
  deleteIcon: {
    fontSize: 20,
    color: '#dc2626'
  },
  emptyText: {
    textAlign: 'center',
    color: '#9ca3af',
    padding: 30,
    fontSize: 16,
  }
});