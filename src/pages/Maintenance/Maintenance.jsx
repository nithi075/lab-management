import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FaTools,
  FaWrench,
  FaExclamationTriangle,
  FaCheckCircle,
  FaClock,
  FaFilter,
  FaSearch,
  FaBell,
  FaCalendarAlt
} from 'react-icons/fa';
import Sidebar from '../../components/Sidebar/Sidebar';
import './Maintenance.css';

const Maintenance = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const maintenanceRecords = [
    {
      id: 'MT-001',
      equipment: 'Centrifuge Machine',
      equipmentId: 'EQ-045',
      issue: 'Motor malfunction',
      priority: 'High',
      status: 'In Progress',
      reportedDate: '2024-01-10',
      assignedTo: 'Tech Team A',
      estimatedCompletion: '2024-01-15'
    },
    {
      id: 'MT-002',
      equipment: 'Spectrophotometer',
      equipmentId: 'EQ-078',
      issue: 'Calibration required',
      priority: 'Medium',
      status: 'Pending',
      reportedDate: '2024-01-12',
      assignedTo: 'Tech Team B',
      estimatedCompletion: '2024-01-18'
    },
    {
      id: 'MT-003',
      equipment: 'Water Bath',
      equipmentId: 'EQ-092',
      issue: 'Temperature sensor faulty',
      priority: 'Low',
      status: 'Completed',
      reportedDate: '2024-01-08',
      assignedTo: 'Tech Team A',
      estimatedCompletion: '2024-01-11'
    },
    {
      id: 'MT-004',
      equipment: 'Optical Microscope',
      equipmentId: 'EQ-012',
      issue: 'Lens alignment needed',
      priority: 'Medium',
      status: 'In Progress',
      reportedDate: '2024-01-11',
      assignedTo: 'Tech Team C',
      estimatedCompletion: '2024-01-16'
    },
    {
      id: 'MT-005',
      equipment: 'pH Meter',
      equipmentId: 'EQ-056',
      issue: 'Electrode replacement',
      priority: 'High',
      status: 'Pending',
      reportedDate: '2024-01-13',
      assignedTo: 'Tech Team A',
      estimatedCompletion: '2024-01-17'
    },
    {
      id: 'MT-006',
      equipment: 'Autoclave',
      equipmentId: 'EQ-034',
      issue: 'Pressure valve inspection',
      priority: 'Low',
      status: 'Completed',
      reportedDate: '2024-01-05',
      assignedTo: 'Tech Team B',
      estimatedCompletion: '2024-01-09'
    },
  ];

  const filteredRecords = maintenanceRecords.filter(record => {
    const matchesSearch = record.equipment.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          record.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || record.status.toLowerCase().replace(' ', '-') === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const stats = {
    total: maintenanceRecords.length,
    pending: maintenanceRecords.filter(r => r.status === 'Pending').length,
    inProgress: maintenanceRecords.filter(r => r.status === 'In Progress').length,
    completed: maintenanceRecords.filter(r => r.status === 'Completed').length
  };

  const getPriorityClass = (priority) => {
    switch (priority) {
      case 'High': return 'high';
      case 'Medium': return 'medium';
      case 'Low': return 'low';
      default: return '';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Completed': return <FaCheckCircle />;
      case 'In Progress': return <FaWrench />;
      case 'Pending': return <FaClock />;
      default: return <FaTools />;
    }
  };

  return (
    <div className="maintenance-page">
      <Sidebar />

      <main className="maintenance-main">
        <header className="maintenance-header">
          <div className="header-left">
            <motion.h1
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="page-title"
            >
              Maintenance Tracking
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="page-subtitle"
            >
              Monitor equipment repairs and maintenance schedules
            </motion.p>
          </div>
        </header>

        {/* Stats */}
        <div className="maintenance-stats">
          <motion.div
            className="glass-card stat-card-maintenance"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <FaTools className="stat-icon" />
            <div className="stat-info">
              <span className="stat-number">{stats.total}</span>
              <span className="stat-label">Total Tasks</span>
            </div>
          </motion.div>

          <motion.div
            className="glass-card stat-card-maintenance pending"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <FaBell className="stat-icon" />
            <div className="stat-info">
              <span className="stat-number">{stats.pending}</span>
              <span className="stat-label">Pending</span>
            </div>
          </motion.div>

          <motion.div
            className="glass-card stat-card-maintenance progress"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <FaWrench className="stat-icon" />
            <div className="stat-info">
              <span className="stat-number">{stats.inProgress}</span>
              <span className="stat-label">In Progress</span>
            </div>
          </motion.div>

          <motion.div
            className="glass-card stat-card-maintenance completed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <FaCheckCircle className="stat-icon" />
            <div className="stat-info">
              <span className="stat-number">{stats.completed}</span>
              <span className="stat-label">Completed</span>
            </div>
          </motion.div>
        </div>

        {/* Filter Bar */}
        <div className="filter-bar-maintenance">
          <div className="search-filter-section">
            <div className="search-box">
              <FaSearch className="search-icon" />
              <input
                type="text"
                placeholder="Search equipment..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>
            <div className="filter-box">
              <FaFilter className="filter-icon" />
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="filter-select"
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>
            </div>
          </div>

          <motion.button
            className="btn-new-maintenance"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <FaExclamationTriangle />
            Report Issue
          </motion.button>
        </div>

        {/* Maintenance Cards Grid */}
        <div className="maintenance-grid">
          {filteredRecords.map((record, index) => (
            <motion.div
              key={record.id}
              className="glass-card maintenance-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -5 }}
            >
              <div className="card-top">
                <div className={`priority-indicator ${getPriorityClass(record.priority)}`}>
                  {record.priority} Priority
                </div>
                <div className={`status-indicator ${record.status.toLowerCase().replace(' ', '-')}`}>
                  {getStatusIcon(record.status)}
                  {record.status}
                </div>
              </div>

              <div className="card-body-maintenance">
                <h3 className="equipment-name">{record.equipment}</h3>
                <span className="equipment-id">{record.equipmentId}</span>
                <p className="issue-description">{record.issue}</p>
              </div>

              <div className="card-meta">
                <div className="meta-row">
                  <FaCalendarAlt className="meta-icon" />
                  <span>Reported: {record.reportedDate}</span>
                </div>
                <div className="meta-row">
                  <FaClock className="meta-icon" />
                  <span>Est. Completion: {record.estimatedCompletion}</span>
                </div>
                <div className="meta-row">
                  <FaWrench className="meta-icon" />
                  <span>{record.assignedTo}</span>
                </div>
              </div>

              <div className="card-actions-maintenance">
                <motion.button
                  className="btn-action-maintenance view"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  View Details
                </motion.button>
                {record.status !== 'Completed' && (
                  <motion.button
                    className="btn-action-maintenance update"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Update
                  </motion.button>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {filteredRecords.length === 0 && (
          <div className="empty-state">
            <FaTools className="empty-icon" />
            <p>No maintenance records found</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default Maintenance;
