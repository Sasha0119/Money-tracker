import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Plus, Target, Wallet, AlertCircle } from 'lucide-react';
import { useExpenses, categories } from '../context/ExpenseContext';
import './BudgetPlanner.css';

export default function BudgetPlanner() {
  const { expenses, budgets, setBudget, goals, addGoal, deleteGoal } = useExpenses();
  const [newGoal, setNewGoal] = useState({ title: '', target: '', deadline: '' });
  const [isAddingGoal, setIsAddingGoal] = useState(false);

  const getSpentByCategory = (category) => {
    return expenses
      .filter(e => e.category === category)
      .reduce((sum, e) => sum + e.amount, 0);
  };

  const handleAddGoal = (e) => {
    e.preventDefault();
    addGoal({ ...newGoal, target: parseFloat(newGoal.target), current: 0 });
    setNewGoal({ title: '', target: '', deadline: '' });
    setIsAddingGoal(false);
  };

  return (
    <div className="budget-container">
      <header className="page-header">
        <h1>Budget & Goals</h1>
        <p className="text-muted">Plan your finances and track your progress towards your goals.</p>
      </header>

      <div className="budget-grid">
        {/* Budgets Section */}
        <section className="budgets-section">
          <div className="section-header">
            <div className="title-with-icon">
              <Wallet className="primary-icon" />
              <h3>Monthly Budgets</h3>
            </div>
          </div>
          
          <div className="budget-cards">
            {categories.map((cat) => {
              const budget = budgets.find(b => b.category === cat);
              const spent = getSpentByCategory(cat);
              const limit = budget ? budget.limit : 0;
              const percent = limit > 0 ? (spent / limit) * 100 : 0;
              
              return (
                <div key={cat} className="budget-card glass">
                  <div className="budget-info">
                    <h4>{cat}</h4>
                    <div className="budget-inputs">
                      <span>$</span>
                      <input 
                        type="number" 
                        placeholder="Set limit"
                        value={limit || ''}
                        onChange={(e) => setBudget(cat, parseFloat(e.target.value) || 0)}
                      />
                    </div>
                  </div>
                  <div className="budget-progress-container">
                    <div className="progress-stats">
                      <span>Spent: ${spent.toLocaleString()}</span>
                      <span>{percent.toFixed(0)}%</span>
                    </div>
                    <div className="progress-bar">
                      <motion.div 
                        className={`progress-fill ${percent > 100 ? 'over' : percent > 80 ? 'warning' : ''}`}
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.min(percent, 100)}%` }}
                      />
                    </div>
                    {percent > 100 && (
                      <div className="over-budget-hint">
                        <AlertCircle size={14} />
                        <span>${(spent - limit).toLocaleString()} over budget</span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Savings Goals Section */}
        <section className="goals-section">
          <div className="section-header">
            <div className="title-with-icon">
              <Target className="primary-icon" />
              <h3>Savings Goals</h3>
            </div>
            <button className="btn-icon" onClick={() => setIsAddingGoal(true)}>
              <Plus size={20} />
            </button>
          </div>

          <div className="goals-list">
            {isAddingGoal && (
              <motion.form 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="goal-form glass"
                onSubmit={handleAddGoal}
              >
                <input 
                  type="text" 
                  placeholder="Goal Title (e.g. New Car)" 
                  required
                  value={newGoal.title}
                  onChange={(e) => setNewGoal({ ...newGoal, title: e.target.value })}
                />
                <input 
                  type="number" 
                  placeholder="Target Amount" 
                  required
                  value={newGoal.target}
                  onChange={(e) => setNewGoal({ ...newGoal, target: e.target.value })}
                />
                <input 
                  type="date" 
                  required
                  value={newGoal.deadline}
                  onChange={(e) => setNewGoal({ ...newGoal, deadline: e.target.value })}
                />
                <div className="form-actions">
                  <button type="button" onClick={() => setIsAddingGoal(false)}>Cancel</button>
                  <button type="submit" className="btn-primary">Add</button>
                </div>
              </motion.form>
            )}

            {goals.map((goal) => {
              const percent = (goal.current / goal.target) * 100;
              return (
                <div key={goal.id} className="goal-card glass">
                  <div className="goal-header">
                    <h4>{goal.title}</h4>
                    <button className="delete-goal" onClick={() => deleteGoal(goal.id)}>Delete</button>
                  </div>
                  <div className="goal-progress">
                    <div className="goal-amounts">
                      <span>${goal.current.toLocaleString()}</span>
                      <span>Target: ${goal.target.toLocaleString()}</span>
                    </div>
                    <div className="progress-bar">
                      <motion.div 
                        className="progress-fill goal"
                        initial={{ width: 0 }}
                        animate={{ width: `${percent}%` }}
                      />
                    </div>
                    <p className="deadline">Deadline: {goal.deadline}</p>
                  </div>
                </div>
              );
            })}

            {goals.length === 0 && !isAddingGoal && (
              <div className="empty-goals">
                <p>No active goals. Start saving for something special!</p>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
