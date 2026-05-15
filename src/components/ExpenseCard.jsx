import React from 'react';
import { motion } from 'motion/react';
import { Trash2, Edit2 } from 'lucide-react';
import './ExpenseCard.css';

export default function ExpenseCard({ expense, onDelete, onEdit }) {
  return (
    <motion.div 
      className="expense-card-item glass"
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
    >
      <div className="card-left">
        <div className="icon-circle">
          {expense.category.charAt(0)}
        </div>
        <div className="details">
          <h4>{expense.title}</h4>
          <span className="date">{expense.date}</span>
        </div>
      </div>
      
      <div className="category-label">
        {expense.category}
      </div>
      
      <div className="card-right">
        <span className="amount">-${expense.amount.toFixed(2)}</span>
        <div className="actions">
          <button className="icon-btn edit" onClick={() => onEdit(expense)} title="Edit">
            <Edit2 size={16} />
          </button>
          <button className="icon-btn delete" onClick={() => onDelete(expense.id)} title="Delete">
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
