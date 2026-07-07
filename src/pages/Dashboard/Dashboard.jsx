import { motion } from 'framer-motion';
import {
  FaFlask,
  FaCheckCircle,
  FaUsers,
  FaMicroscope,
  FaTools,
  FaBell,
  FaCalendarAlt,
  FaClock,
  FaChartLine
} from 'react-icons/fa';
import Sidebar from '../../components/Sidebar/Sidebar';
import Card from '../../components/Card/Card';
import './Dashboard.css';

const Dashboard = () => {
  const stats = [
    { icon: <FaFlask />, title: 'Total Equipment', value: '247', subtitle: 'Items tracked', trend: 'up', trendValue: '12%', color: 'blue' },
    { icon: <FaCheckCircle />, title: 'Available Items', value: '198', subtitle: 'Ready to use', trend: 'up', trendValue: '8%', color: 'green' },
    { icon: <FaUsers />, title: 'Total Students', value: '1,234', subtitle: 'Active users', trend: 'up', trendValue: '15%', color: 'purple' },
    { icon: <FaMicroscope />, title: "Today's Experiments", value: '28', subtitle: 'Scheduled today', trend: 'down', trendValue: '3%', color: 'cyan' },
    { icon: <FaTools />, title: 'Maintenance', value: '12', subtitle: 'Pending tasks', color: 'orange' },
    { icon: <FaBell />, title: 'Alerts', value: '5', subtitle: 'New notifications', color: 'red' }
  ];

  const recentActivity = [
    { id: 1, action: 'Equipment checked out', item: 'Microscope #M-234', user: 'Dr. Sarah Chen', time: '2 minutes ago', status: 'completed' },
    { id: 2, action: 'Experiment started', item: 'Chemical Analysis Lab', user: 'Prof. Michael Brown', time: '15 minutes ago', status: 'in-progress' },
    { id: 3, action: 'Maintenance completed', item: 'Centrifuge #C-089', user: 'Tech Team', time: '30 minutes ago', status: 'completed' },
    { id: 4, action: 'New student registered', item: 'John Smith', user: 'Admin', time: '1 hour ago', status: 'completed' },
    { id: 5, action: 'Equipment returned', item: 'Bunsen Burner #B-112', user: 'Students Group A', time: '2 hours ago', status: 'completed' },
    { id: 6, action: 'Calibration due', item: 'pH Meter #P-045', user: 'System Alert', time: '3 hours ago', status: 'pending' },
  ];

  const upcomingExperiments = [
    { id: 1, name: 'DNA Extraction', time: '09:00 AM', lab: 'Biology Lab 1', instructor: 'Dr. Wilson' },
    { id: 2, name: 'Spectroscopy Analysis', time: '11:30 AM', lab: 'Physics Lab 2', instructor: 'Prof. Garcia' },
    { id: 3, name: 'Chemical Synthesis', time: '02:00 PM', lab: 'Chemistry Lab', instructor: 'Dr. Lee' },
  ];

  return (
    <div className="dashboard-page">
      <Sidebar />

      <main className="dashboard-main">
        <header className="dashboard-header">
          <div className="header-left">
            <motion.h1
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="page-title"
            >
              Dashboard
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="page-subtitle"
            >
              Welcome back, Admin! Here's your laboratory overview.
            </motion.p>
          </div>

          <div className="header-right">
            <div className="header-date">
              <FaCalendarAlt className="date-icon" />
              <span>{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
            </div>
          </div>
        </header>

        {/* Stats Grid */}
        <section className="stats-section">
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card
                  icon={stat.icon}
                  title={stat.title}
                  value={stat.value}
                  subtitle={stat.subtitle}
                  trend={stat.trend}
                  trendValue={stat.trendValue}
                  color={stat.color}
                />
              </motion.div>
            ))}
          </div>
        </section>

        {/* Main Content */}
        <section className="content-section">
          <div className="content-grid">
            {/* Recent Activity */}
            <motion.div
              className="glass-card activity-card"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <div className="card-header-section">
                <h2 className="card-title-section">
                  <FaClock className="section-icon" />
                  Recent Activity
                </h2>
                <button className="view-all-btn">View All</button>
              </div>

              <div className="activity-list">
                {recentActivity.map((activity, index) => (
                  <motion.div
                    key={activity.id}
                    className="activity-item"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <div className={`activity-status ${activity.status}`}></div>
                    <div className="activity-content">
                      <div className="activity-main">
                        <span className="activity-action">{activity.action}</span>
                        <span className="activity-item-name">{activity.item}</span>
                      </div>
                      <div className="activity-meta">
                        <span className="activity-user">{activity.user}</span>
                        <span className="activity-time">{activity.time}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Upcoming Experiments */}
            <motion.div
              className="glass-card experiments-card"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <div className="card-header-section">
                <h2 className="card-title-section">
                  <FaMicroscope className="section-icon" />
                  Upcoming Experiments
                </h2>
                <button className="view-all-btn">Schedule</button>
              </div>

              <div className="experiments-list">
                {upcomingExperiments.map((exp, index) => (
                  <motion.div
                    key={exp.id}
                    className="experiment-item"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className="experiment-time">
                      <span className="time-value">{exp.time}</span>
                    </div>
                    <div className="experiment-details">
                      <h3 className="experiment-name">{exp.name}</h3>
                      <p className="experiment-location">
                        <span className="lab-name">{exp.lab}</span>
                        <span className="divider">•</span>
                        <span className="instructor">{exp.instructor}</span>
                      </p>
                    </div>
                    <div className="experiment-badge">Scheduled</div>
                  </motion.div>
                ))}
              </div>

              <button className="schedule-btn">
                <FaCalendarAlt />
                View Full Calendar
              </button>
            </motion.div>
          </div>

          {/* Quick Stats Row */}
          <div className="quick-stats-row">
            <motion.div
              className="glass-card quick-stat"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <div className="quick-stat-icon blue">
                <FaChartLine />
              </div>
              <div className="quick-stat-content">
                <span className="quick-stat-value">94%</span>
                <span className="quick-stat-label">Equipment Utilization</span>
              </div>
              <div className="quick-stat-progress">
                <div className="progress-fill" style={{ width: '94%' }}></div>
              </div>
            </motion.div>

            <motion.div
              className="glass-card quick-stat"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <div className="quick-stat-icon green">
                <FaCheckCircle />
              </div>
              <div className="quick-stat-content">
                <span className="quick-stat-value">98.5%</span>
                <span className="quick-stat-label">System Uptime</span>
              </div>
              <div className="quick-stat-progress">
                <div className="progress-fill green" style={{ width: '98.5%' }}></div>
              </div>
            </motion.div>

            <motion.div
              className="glass-card quick-stat"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <div className="quick-stat-icon purple">
                <FaUsers />
              </div>
              <div className="quick-stat-content">
                <span className="quick-stat-value">847</span>
                <span className="quick-stat-label">Active Sessions</span>
              </div>
              <div className="quick-stat-progress">
                <div className="progress-fill purple" style={{ width: '85%' }}></div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Dashboard;
