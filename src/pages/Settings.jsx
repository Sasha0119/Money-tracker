import React from 'react';
import { motion } from 'motion/react';
import { Moon, Sun, Download, Trash2, Shield, Info } from 'lucide-react';
import { useExpenses } from '../context/ExpenseContext';
import './Settings.css';

export default function Settings() {
  const { theme, toggleTheme, expenses } = useExpenses();

  const exportData = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(expenses));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href",     dataStr);
    downloadAnchorNode.setAttribute("download", "expenses_export.json");
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  const clearData = () => {
    if (window.confirm("Are you sure you want to delete all data? This cannot be undone.")) {
      localStorage.clear();
      window.location.reload();
    }
  };

  return (
    <div className="settings-container">
      <header className="page-header">
        <h1>Settings</h1>
        <p className="text-muted">Manage your application preferences and data.</p>
      </header>

      <div className="settings-grid">
        <motion.section 
          className="settings-card glass"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="settings-item">
            <div className="item-info">
              <Sun className="item-icon" />
              <div>
                <h4>Appearance</h4>
                <p className="text-muted">Toggle between light and dark mode</p>
              </div>
            </div>
            <button className={`theme-toggle ${theme}`} onClick={toggleTheme}>
              <div className="toggle-thumb">
                {theme === 'dark' ? <Moon size={14} /> : <Sun size={14} />}
              </div>
            </button>
          </div>
        </motion.section>

        <motion.section 
          className="settings-card glass"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h3>Data Management</h3>
          <div className="settings-list">
            <div className="settings-item pointer" onClick={exportData}>
              <div className="item-info">
                <Download className="item-icon" />
                <div>
                  <h4>Export Data</h4>
                  <p className="text-muted">Download your expenses in JSON format</p>
                </div>
              </div>
            </div>

            <div className="settings-item pointer" onClick={clearData}>
              <div className="item-info">
                <Trash2 className="item-icon danger" />
                <div>
                  <h4>Clear All Data</h4>
                  <p className="text-muted">Permanently delete all expenses and budgets</p>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        <motion.section 
          className="settings-card glass"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h3>About SmartSpend AI</h3>
          <div className="settings-list">
            <div className="settings-item">
              <div className="item-info">
                <Shield className="item-icon" />
                <div>
                  <h4>Security & Privacy</h4>
                  <p className="text-muted">Your data is stored locally on your device.</p>
                </div>
              </div>
            </div>
            <div className="settings-item">
              <div className="item-info">
                <Info className="item-icon" />
                <div>
                  <h4>Version</h4>
                  <p className="text-muted">v1.0.4 Premium</p>
                </div>
              </div>
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
}
