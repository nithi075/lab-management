import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FaMicroscope,
  FaFlask,
  FaUsers,
  FaClipboardList,
  FaTools,
  FaChartLine,
  FaArrowRight,
  FaAtom,
  FaVial
} from 'react-icons/fa';
import Navbar from '../../components/Navbar/Navbar';
import './Home.css';

const Home = () => {
  const features = [
    {
      icon: <FaFlask />,
      title: 'Equipment Tracking',
      description: 'Monitor and manage all laboratory equipment with real-time status updates and condition reports.'
    },
    {
      icon: <FaMicroscope />,
      title: 'Experiment Scheduling',
      description: 'Plan and schedule experiments efficiently with automated resource allocation and conflict detection.'
    },
    {
      icon: <FaUsers />,
      title: 'Student Records',
      description: 'Maintain comprehensive student profiles with academic history, performance metrics, and lab access.'
    },
    {
      icon: <FaClipboardList />,
      title: 'Attendance Management',
      description: 'Track student attendance with digital check-ins, absence alerts, and attendance analytics.'
    },
    {
      icon: <FaTools />,
      title: 'Maintenance Alerts',
      description: 'Automated maintenance scheduling and alerts to ensure equipment longevity and safety compliance.'
    },
    {
      icon: <FaChartLine />,
      title: 'Report Analytics',
      description: 'Generate comprehensive reports with visualizations for insights into lab utilization and performance.'
    }
  ];

  const stats = [
    { value: '500+', label: 'Equipment Items' },
    { value: '1000+', label: 'Students' },
    { value: '200+', label: 'Experiments' },
    { value: '99%', label: 'Uptime' }
  ];

  return (
    <div className="home-page">
      <Navbar />

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-background">
          <div className="gradient-orb orb-1"></div>
          <div className="gradient-orb orb-2"></div>
          <div className="gradient-orb orb-3"></div>
          <div className="grid-pattern"></div>
        </div>

        <div className="hero-container">
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="hero-badge"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
            >
              <span className="badge-icon"><FaAtom /></span>
              Next-Gen Lab Management
            </motion.div>

            <motion.h1
              className="hero-title"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              Smart Laboratory
              <span className="title-highlight"> Management System</span>
            </motion.h1>

            <motion.p
              className="hero-subtitle"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              Manage laboratory equipment, students, experiments, attendance and reports digitally.
              <br />
              Streamline your lab operations with our comprehensive management platform.
            </motion.p>

            <motion.div
              className="hero-actions"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <Link to="/login" className="btn-primary-hero">
                Get Started <FaArrowRight className="btn-icon" />
              </Link>
              <Link to="/dashboard" className="btn-secondary-hero">
                View Demo
              </Link>
            </motion.div>

            <motion.div
              className="hero-stats"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              {stats.map((stat, index) => (
                <div key={index} className="stat-item">
                  <span className="stat-value">{stat.value}</span>
                  <span className="stat-label">{stat.label}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="visual-card main-card">
              <div className="card-header-visual">
                <span className="card-icon-visual"><FaFlask /></span>
                <span className="card-title-visual">Laboratory Dashboard</span>
              </div>
              <div className="card-metrics">
                <div className="metric">
                  <span className="metric-value">247</span>
                  <span className="metric-label">Active Items</span>
                </div>
                <div className="metric">
                  <span className="metric-value">98%</span>
                  <span className="metric-label">Efficiency</span>
                </div>
              </div>
              <div className="card-progress">
                <div className="progress-bar" style={{ width: '75%' }}></div>
              </div>
            </div>

            <motion.div
              className="visual-card floating-card card-1"
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <FaVial className="floating-icon" />
              <span>Active Experiment</span>
            </motion.div>

            <motion.div
              className="visual-card floating-card card-2"
              animate={{ y: [0, 15, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            >
              <FaUsers className="floating-icon" />
              <span>42 Students Online</span>
            </motion.div>

            <motion.div
              className="visual-card floating-card card-3"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
            >
              <FaTools className="floating-icon" />
              <span>Maintenance OK</span>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="features-container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title">
              Powerful Features for
              <span className="title-highlight"> Modern Labs</span>
            </h2>
            <p className="section-subtitle">
              Everything you need to manage your laboratory efficiently in one integrated platform.
            </p>
          </motion.div>

          <div className="features-grid">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="feature-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
              >
                <div className="feature-icon">{feature.icon}</div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
                <div className="feature-arrow">
                  <FaArrowRight />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <motion.div
          className="cta-container"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="cta-title">Ready to Transform Your Laboratory?</h2>
          <p className="cta-subtitle">
            Join hundreds of institutions already using LabManager to streamline their operations.
          </p>
          <Link to="/login" className="btn-cta">
            Start Free Trial <FaArrowRight className="btn-icon" />
          </Link>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="home-footer">
        <div className="footer-content">
          <div className="footer-brand">
            <FaMicroscope className="footer-logo" />
            <span>LabManager</span>
          </div>
          <p className="footer-text">© 2024 Laboratory Management System. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
