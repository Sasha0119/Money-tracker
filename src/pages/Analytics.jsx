import React from 'react';
import { motion } from 'motion/react';
import { Pie, Bar } from 'react-chartjs-2';
import { useExpenses, categories } from '../context/ExpenseContext';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title
} from 'chart.js';
import './Analytics.css';

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title
);

export default function Analytics() {
  const { expenses } = useExpenses();

  const categoryTotals = categories.map(cat => {
    return expenses
      .filter(e => e.category === cat)
      .reduce((sum, e) => sum + e.amount, 0);
  });

  const pieData = {
    labels: categories,
    datasets: [
      {
        data: categoryTotals,
        backgroundColor: [
          '#6366f1', '#10b981', '#f59e0b', '#ef4444', 
          '#ec4899', '#8b5cf6', '#06b6d4', '#f97316', '#64748b'
        ],
        borderWidth: 0,
      },
    ],
  };

  const barData = {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
    datasets: [
      {
        label: 'Spending',
        data: [450, 600, 320, 800],
        backgroundColor: '#6366f1',
        borderRadius: 8,
      },
    ],
  };

  const totalSpent = categoryTotals.reduce((a, b) => a + b, 0);

  return (
    <div className="analytics-container">
      <header className="page-header">
        <h1>Spending Analytics</h1>
        <p className="text-muted">Deep dive into your spending habits and patterns.</p>
      </header>

      <div className="analytics-grid">
        <motion.section 
          className="chart-card glass"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h3>Category Breakdown</h3>
          <div className="pie-wrapper">
            {totalSpent > 0 ? (
              <Pie data={pieData} options={{ maintainAspectRatio: false }} />
            ) : (
              <div className="empty-chart">Add expenses to see breakdown</div>
            )}
          </div>
        </motion.section>

        <motion.section 
          className="chart-card glass"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h3>Weekly Comparison</h3>
          <div className="bar-wrapper">
            <Bar data={barData} options={{ maintainAspectRatio: false, plugins: { legend: { display: false } } }} />
          </div>
        </motion.section>

        <motion.section 
          className="data-card glass full-width"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h3>Detailed Expenditure</h3>
          <table className="analytics-table">
            <thead>
              <tr>
                <th>Category</th>
                <th>Total Spent</th>
                <th>Count</th>
                <th>Percentage</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((cat, i) => {
                const total = categoryTotals[i];
                const count = expenses.filter(e => e.category === cat).length;
                if (total === 0) return null;
                return (
                  <tr key={cat}>
                    <td>
                      <div className="cat-cell">
                        <span className="dot" style={{ background: pieData.datasets[0].backgroundColor[i] }}></span>
                        {cat}
                      </div>
                    </td>
                    <td>${total.toLocaleString()}</td>
                    <td>{count}</td>
                    <td>{totalSpent > 0 ? ((total / totalSpent) * 100).toFixed(1) : 0}%</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </motion.section>
      </div>
    </div>
  );
}
