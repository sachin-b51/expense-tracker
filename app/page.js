'use client';

import { useState, useEffect } from 'react';
import AddExpense from './components/AddExpense';
import ExpenseList from './components/ExpenseList';
import Summary from './components/Summary';
import ThemeToggle from './components/ThemeToggle';

export default function Home() {
  const [expenses, setExpenses] = useState([]);
  const [loaded, setLoaded] = useState(false);

  const [filterCategory, setFilterCategory] = useState('All');
  const [searchNote, setSearchNote] = useState('');

  // Load from local storage on mount
  useEffect(() => {
    const saved = localStorage.getItem('expenses');
    if (saved) {
      setExpenses(JSON.parse(saved));
    }
    setLoaded(true);
  }, []);

  // Save to local storage whenever expenses change
  useEffect(() => {
    if (loaded) {
      localStorage.setItem('expenses', JSON.stringify(expenses));
    }
  }, [expenses, loaded]);

  const addExpense = (expense) => {
    setExpenses([expense, ...expenses]);
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter((exp) => exp.id !== id));
  };

  const filteredExpenses = expenses.filter((expense) => {
    const matchesCategory = filterCategory === 'All' || expense.category === filterCategory;
    const matchesNote = expense.note.toLowerCase().includes(searchNote.toLowerCase());
    return matchesCategory && matchesNote;
  });

  if (!loaded) return null;

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 py-10 px-4 sm:px-6 lg:px-8 transition-colors duration-200">
      <ThemeToggle />
      <div className="max-w-4xl mx-auto">
        <header className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Simple Expense Tracker</h1>
          <p className="text-gray-600 dark:text-gray-300 mt-2">Manage your daily expenses with ease</p>
        </header>

        <Summary expenses={expenses} />

        <AddExpense onAdd={addExpense} />

        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md mb-6 flex flex-col md:flex-row gap-4 transition-colors duration-200">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Filter by Category</label>
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="block w-full rounded-md border-gray-300 dark:border-gray-600 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white sm:text-sm p-2 border"
            >
              <option value="All">All Categories</option>
              <option value="Food">Food</option>
              <option value="Travel">Travel</option>
              <option value="Shopping">Shopping</option>
              <option value="Bills">Bills</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Search by Note</label>
            <input
              type="text"
              value={searchNote}
              onChange={(e) => setSearchNote(e.target.value)}
              placeholder="Search notes..."
              className="block w-full rounded-md border-gray-300 dark:border-gray-600 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white sm:text-sm p-2 border"
            />
          </div>
        </div>

        <ExpenseList expenses={filteredExpenses} onDelete={deleteExpense} />
      </div>
    </div>
  );
}
