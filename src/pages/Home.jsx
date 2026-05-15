import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  ArrowRight, 
  BrainCircuit, 
  ShieldCheck, 
  Layers, 
  BarChart4, 
  CreditCard,
  CheckCircle2
} from 'lucide-react';
import './Home.css';

export default function Home() {
  const navigate = useNavigate();

  const features = [
    {
      icon: <BrainCircuit size={28} />,
      title: "AI Financial Advisor",
      desc: "Get personalized insights and spending tips powered by advanced machine learning."
    },
    {
      icon: <BarChart4 size={28} />,
      title: "Visual Analytics",
      desc: "Beautifully designed charts and graphs to help you visualize your cash flow."
    },
    {
      icon: <Layers size={28} />,
      title: "Budget Management",
      desc: "Set smart budgets by category and receive alerts before you overspend."
    },
    {
      icon: <ShieldCheck size={28} />,
      title: "Private & Secure",
      desc: "Your financial data stays local on your device. We never store it on our servers."
    }
  ];

  return (
    <div className="home-page">
      {/* Navbar */}
      <nav className="home-nav glass">
        <div className="container nav-content">
          <div className="nav-logo">
            <CreditCard className="logo-icon" />
            <span>SmartSpend AI</span>
          </div>
          <button className="btn-primary-sm" onClick={() => navigate('/dashboard')}>
            Launch Dashboard
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-content">
          <motion.div 
            className="hero-text"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="badge glass">Next-Gen Wealth Management</div>
            <h1>Master Your Money with <span className="text-gradient">AI Intelligence</span></h1>
            <p className="hero-description">
              The professional expense analyzer that goes beyond tracking. Get deep insights, 
              visualize your trends, and reach your savings goals faster with SmartSpend AI.
            </p>
            <div className="hero-actions">
              <button className="btn-primary-lg" onClick={() => navigate('/dashboard')}>
                Get Started Free
                <ArrowRight size={20} />
              </button>
              <div className="hero-trust">
                <CheckCircle2 size={16} />
                <span>No credit card required</span>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="hero-image"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <div className="dashboard-preview glass">
              <div className="preview-header">
                <div className="window-dots"><span></span><span></span><span></span></div>
                <div className="window-bar"></div>
              </div>
              <div className="preview-body">
                <div className="preview-stats">
                  <div className="p-stat"></div>
                  <div className="p-stat"></div>
                  <div className="p-stat"></div>
                </div>
                <div className="preview-chart"></div>
                <div className="preview-list">
                  <div className="p-item"></div>
                  <div className="p-item"></div>
                  <div className="p-item"></div>
                </div>
              </div>
            </div>
            <div className="blob blob-1"></div>
            <div className="blob blob-2"></div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="features">
        <div className="container">
          <div className="section-title">
            <h2>Why Professional Analysts Choose Us</h2>
            <p className="text-muted">Built for those who take their financial goals seriously.</p>
          </div>
          <div className="features-grid">
            {features.map((f, i) => (
              <motion.div 
                key={i} 
                className="feature-card glass"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="feature-icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p className="text-muted">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-banner">
        <div className="container cta-content glass">
          <h2>Ready to transform your finances?</h2>
          <p>Join thousands of users smarter with their money.</p>
          <button className="btn-white" onClick={() => navigate('/dashboard')}>
            Create Your Account
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="home-footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-logo">
              <CreditCard size={20} />
              <span>SmartSpend AI</span>
            </div>
            <p className="footer-copyright">&copy; 2026 SmartSpend AI. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
