import React, { createContext, useContext, useState, useEffect } from 'react';

/**
 * @typedef {Object} Expense
 * @property {string} id
 * @property {string} title
 * @property {number} amount
 * @property {string} category
 * @property {string} date
 * @property {string} [notes]
 */

/**
 * @typedef {Object} Budget
 * @property {string} category
 * @property {number} limit
 */

/**
 * @typedef {Object} SavingsGoal
 * @property {string} id
 * @property {string} title
 * @property {number} target
 * @property {number} current
 * @property {string} deadline
 */

const ExpenseContext = createContext(null);

export const categories = [
  'Food', 'Transport', 'Entertainment', 'Shopping', 'Bills', 'Health', 'Travel', 'Education', 'Other'
];

export function ExpenseProvider({ children }) {
  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem('expenses');
    return saved ? JSON.parse(saved) : [];
  });

  const [budgets, setBudgets] = useState(() => {
    const saved = localStorage.getItem('budgets');
    return saved ? JSON.parse(saved) : [];
  });

  const [goals, setGoals] = useState(() => {
    const saved = localStorage.getItem('goals');
    return saved ? JSON.parse(saved) : [];
  });

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'dark';
  });

  useEffect(() => {
    localStorage.setItem('expenses', JSON.stringify(expenses));
  }, [expenses]);

  useEffect(() => {
    localStorage.setItem('budgets', JSON.stringify(budgets));
  }, [budgets]);

  useEffect(() => {
    localStorage.setItem('goals', JSON.stringify(goals));
  }, [goals]);

  useEffect(() => {
    localStorage.setItem('theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const addExpense = (expense) => {
    setExpenses(prev => [{ ...expense, id: Date.now().toString() }, ...prev]);
  };

  const deleteExpense = (id) => {
    setExpenses(prev => prev.filter(e => e.id !== id));
  };

  const updateExpense = (id, updated) => {
    setExpenses(prev => prev.map(e => e.id === id ? { ...e, ...updated } : e));
  };

  const setBudget = (category, limit) => {
    setBudgets(prev => {
      const existing = prev.find(b => b.category === category);
      if (existing) {
        return prev.map(b => b.category === category ? { ...b, limit } : b);
      }
      return [...prev, { category, limit }];
    });
  };

  const addGoal = (goal) => {
    setGoals(prev => [...prev, { ...goal, id: Date.now().toString() }]);
  };

  const updateGoal = (id, current) => {
    setGoals(prev => prev.map(g => g.id === id ? { ...g, current } : g));
  };

  const deleteGoal = (id) => {
    setGoals(prev => prev.filter(g => g.id !== id));
  };

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  return (
    <ExpenseContext.Provider value={{
      expenses, addExpense, deleteExpense, updateExpense,
      budgets, setBudget,
      goals, addGoal, updateGoal, deleteGoal,
      theme, toggleTheme
    }}>
      {children}
    </ExpenseContext.Provider>
  );
}

export function useExpenses() {
  const context = useContext(ExpenseContext);
  if (!context) throw new Error('useExpenses must be used within ExpenseProvider');
  return context;
}
