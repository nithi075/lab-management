import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FaChartBar,
  FaChartLine,
  FaChartPie,
  FaDownload,
  FaCalendarAlt,
  FaFilter,
  FaArrowUp,
  FaArrowDown,
  FaFlask,
  FaUsers,
  FaTools,
  FaClipboardList
} from 'react-icons/fa';
import Sidebar from '../../components/Sidebar/Sidebar';
import './Reports.css';

const Reports = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('month');

  const stats = [
    { label: 'Total Experiments', value: '247', change: '+12%', trend: 'up', icon: <FaFlask />, color: 'blue' },
    { label: 'Active Students', value: '1,234', change: '+8%', trend: 'up', icon: <FaUsers />, color: 'purple' },
    { label: 'Equipment Utilization', value: '94%', change: '+5%', trend: 'up', icon: <FaTools />, color: 'green' },
    { label: 'Avg Attendance', value: '87%', change: '-2%', trend: 'down', icon: <FaClipboardList />, color: 'orange' }
  ];

  const chartData = {
    experiments: [45, 62, 58, 72, 68, 85, 90, 78, 95, 88, 102, 110],
    students: [820, 950, 1100, 1050, 1150, 1200, 1180, 1250, 1300, 1280, 1320, 1380],
    months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  };

  const labUsage = [
    { name: 'Biology Lab 1', usage: 85, experiments: 45 },
    { name: 'Chemistry Lab', usage: 72, experiments: 38 },
    { name: 'Physics Lab 1', usage: 68, experiments: 32 },
    { name: 'Electronics Lab', usage: 55, experiments: 28 },
    { name: 'Biochemistry Lab', usage: 48, experiments: 24 },
  ];

  const topEquipment = [
    { name: 'Optical Microscope', uses: 245, status: 'Available' },
    { name: 'Digital Balance', uses: 198, status: 'Available' },
    { name: 'Spectrophotometer', uses: 156, status: 'In Use' },
    { name: 'Centrifuge Machine', uses: 142, status: 'Maintenance' },
    { name: 'pH Meter', uses: 128, status: 'Available' },
  ];

  return (
    <div className="reports-page">
      <Sidebar />

      <main className="reports-main">
        <header className="reports-header">
          <div className="header-left">
            <motion.h1
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="page-title"
            >
              Analytics & Reports
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="page-subtitle"
            >
              Laboratory performance metrics and insights
            </motion.p>
          </div>

          <div className="header-actions">
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="period-select"
            >
              <option value="week">This Week</option>
              <option value="month">This Month</option>
              <option value="quarter">This Quarter</option>
              <option value="year">This Year</option>
            </select>
            <motion.button
              className="btn-export"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <FaDownload />
              Export Report
            </motion.button>
          </div>
        </header>

        {/* Stats Cards */}
        <div className="stats-row">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              className="glass-card stat-card-report"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className={`stat-icon-report ${stat.color}`}>
                {stat.icon}
              </div>
              <div className="stat-content">
                <span className="stat-value-report">{stat.value}</span>
                <span className="stat-label-report">{stat.label}</span>
                <span className={`stat-change ${stat.trend}`}>
                  {stat.trend === 'up' ? <FaArrowUp /> : <FaArrowDown />}
                  {stat.change}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Charts Row */}
        <div className="charts-row">
          <motion.div
            className="glass-card chart-card"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="chart-header">
              <h2>
                <FaChartLine className="chart-icon" />
                Experiments Overview
              </h2>
            </div>
            <div className="chart-container">
              <div className="bar-chart">
                {chartData.experiments.map((value, index) => (
                  <div key={index} className="bar-group">
                    <motion.div
                      className="bar"
                      initial={{ height: 0 }}
                      animate={{ height: `${(value / 120) * 100}%` }}
                      transition={{ delay: index * 0.05, duration: 0.5 }}
                    />
                    <span className="bar-label">{chartData.months[index]}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            className="glass-card chart-card"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="chart-header">
              <h2>
                <FaChartPie className="chart-icon" />
                Lab Usage Distribution
              </h2>
            </div>
            <div className="usage-list">
              {labUsage.map((lab, index) => (
                <motion.div
                  key={index}
                  className="usage-item"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="usage-info">
                    <span className="lab-name">{lab.name}</span>
                    <span className="experiment-count">{lab.experiments} experiments</span>
                  </div>
                  <div className="usage-bar-container">
                    <div className="usage-bar-bg">
                      <motion.div
                        className="usage-bar-fill"
                        initial={{ width: 0 }}
                        animate={{ width: `${lab.usage}%` }}
                        transition={{ delay: 0.5 + index * 0.1 }}
                      />
                    </div>
                    <span className="usage-percent">{lab.usage}%</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Tables Row */}
        <div className="tables-row">
          <motion.div
            className="glass-card table-card-report"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="table-header-report">
              <h2>
                <FaTools className="table-icon" />
                Top Equipment Usage
              </h2>
            </div>
            <table className="report-table">
              <thead>
                <tr>
                  <th>Equipment</th>
                  <th>Uses</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {topEquipment.map((item, index) => (
                  <motion.tr
                    key={index}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <td>{item.name}</td>
                    <td className="uses-count">{item.uses}</td>
                    <td>
                      <span className={`status-badge-report ${item.status.toLowerCase().replace(' ', '-')}`}>
                        {item.status}
                      </span>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </motion.div>

          <motion.div
            className="glass-card metrics-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="metrics-header">
              <h2>
                <FaChartBar className="metrics-icon" />
                Key Metrics
              </h2>
            </div>
            <div className="metrics-grid">
              <div className="metric-box">
                <span className="metric-value">98.5%</span>
                <span className="metric-label">System Uptime</span>
              </div>
              <div className="metric-box">
                <span className="metric-value">4.8/5</span>
                <span className="metric-label">User Satisfaction</span>
              </div>
              <div className="metric-box">
                <span className="metric-value">24hr</span>
                <span className="metric-label">Avg Response</span>
              </div>
              <div className="metric-box">
                <span className="metric-value">15%</span>
                <span className="metric-label">Cost Savings</span>
              </div>
            </div>
            <div className="quick-insights">
              <h3>Quick Insights</h3>
              <ul>
                <li>Biology Lab shows highest utilization this month</li>
                <li>Optical Microscope is most used equipment</li>
                <li>Student attendance improved by 5% compared to last month</li>
                <li>Maintenance requests reduced by 12%</li>
              </ul>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default Reports;
