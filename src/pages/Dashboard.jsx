import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Plus, 
  Search,
  BrainCircuit,
  Filter,
  ArrowUpRight,
  Trash2
} from 'lucide-react';
import { useExpenses } from '../context/ExpenseContext';
import { getFinancialInsights } from '../services/geminiService';
import ExpenseCard from '../components/ExpenseCard';
import ExpenseModal from '../components/ExpenseModal';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import './Dashboard.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export default function Dashboard() {
  const { expenses, deleteExpense, theme } = useExpenses();
  const [insights, setInsights] = useState([]);
  const [loadingInsights, setLoadingInsights] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [editingExpense, setEditingExpense] = useState(null);

  useEffect(() => {
    async function fetchInsights() {
      setLoadingInsights(true);
      const data = await getFinancialInsights(expenses, []);
      setInsights(data);
      setLoadingInsights(false);
    }
    fetchInsights();
  }, [expenses]);

  const totalSpent = expenses.reduce((sum, e) => sum + e.amount, 0);
  const recentExpenses = expenses.slice(0, 5);

  const filteredExpenses = expenses.filter(e => 
    e.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    e.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const chartData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Monthly Spending',
        data: [1200, 1900, 1500, 2100, 1800, totalSpent > 0 ? totalSpent : 1600],
        fill: true,
        backgroundColor: 'rgba(99, 102, 241, 0.1)',
        borderColor: '#6366f1',
        tension: 0.4,
        pointRadius: 4,
        pointBackgroundColor: '#6366f1',
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
    },
    scales: {
      y: {
        grid: { color: theme === 'dark' ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.05)' },
        ticks: { color: '#94a3b8' }
      },
      x: {
        grid: { display: false },
        ticks: { color: '#94a3b8' }
      }
    }
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div>
          <h1>Welcome Back</h1>
          <p className="text-muted">Here's your financial overview for this month.</p>
        </div>
        <button className="btn-primary" onClick={() => { setEditingExpense(null); setIsModalOpen(true); }}>
          <Plus size={20} />
          <span>Add Expense</span>
        </button>
      </header>

      {/* Stats Grid */}
      <div className="stats-grid">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="stat-card glass">
          <div className="stat-icon-wrapper income">
            <TrendingUp size={24} />
          </div>
          <div className="stat-info">
            <span className="text-muted">Total Balance</span>
            <h3>$12,450.00</h3>
            <span className="trend positive">+2.5% vs last month</span>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="stat-card glass">
          <div className="stat-icon-wrapper expense">
            <TrendingDown size={24} />
          </div>
          <div className="stat-info">
            <span className="text-muted">Monthly Spending</span>
            <h3>${totalSpent.toLocaleString()}</h3>
            <span className="trend negative">-1.2% vs last month</span>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="stat-card glass">
          <div className="stat-icon-wrapper alert">
            <BrainCircuit size={24} />
          </div>
          <div className="stat-info">
            <span className="text-muted">Active Budgets</span>
            <h3>4 / 6</h3>
            <span className="trend positive">On track</span>
          </div>
        </motion.div>
      </div>

      <div className="dashboard-grid">
        {/* Main Section */}
        <div className="main-panel">
          <section className="chart-section glass">
            <div className="section-header">
              <h3>Spendings Analysis</h3>
              <div className="filters">
                <button className="btn-ghost active">Monthly</button>
                <button className="btn-ghost">Weekly</button>
              </div>
            </div>
            <div className="chart-wrapper">
              <Line data={chartData} options={chartOptions} />
            </div>
          </section>

          <section className="transactions-section glass">
            <div className="section-header">
              <h3>Recent Transactions</h3>
              <div className="search-box">
                <Search size={18} />
                <input 
                  type="text" 
                  placeholder="Search expenses..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            
            <div className="expense-list">
              {filteredExpenses.slice(0, 8).map((expense) => (
                <ExpenseCard 
                  key={expense.id} 
                  expense={expense} 
                  onDelete={deleteExpense}
                  onEdit={(exp) => { setEditingExpense(exp); setIsModalOpen(true); }}
                />
              ))}
              {filteredExpenses.length === 0 && (
                <div className="empty-state">
                  <p className="text-muted">No expenses found matching your search.</p>
                </div>
              )}
            </div>
          </section>
        </div>

        {/* Sidebar Panel */}
        <aside className="side-panel">
          <section className="ai-insights glass">
            <div className="section-header">
              <BrainCircuit className="ai-icon" />
              <h3>AI Insights</h3>
            </div>
            <div className="insights-list">
              {loadingInsights ? (
                <div className="loading-shimmer">
                  <div className="shimmer-line"></div>
                  <div className="shimmer-line"></div>
                  <div className="shimmer-line"></div>
                </div>
              ) : (
                insights.map((insight, idx) => (
                  <motion.div 
                    key={idx} 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: idx * 0.1 }}
                    className="insight-card"
                  >
                    <ArrowUpRight className="insight-arrow" />
                    <p>{insight}</p>
                  </motion.div>
                ))
              )}
            </div>
          </section>

          <section className="upcoming-bills glass">
            <h3>Quick Actions</h3>
            <div className="actions-grid">
              <button className="quick-btn" onClick={() => setIsModalOpen(true)}>Add Bill</button>
              <button className="quick-btn">Export Data</button>
              <button className="quick-btn">Set Budget</button>
            </div>
          </section>
        </aside>
      </div>

      <ExpenseModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        initialData={editingExpense}
      />
    </div>
  );
}
