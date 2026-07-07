import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FaMicroscope,
  FaFlask,
  FaAtom,
  FaVial,
  FaFilter,
  FaCalendarAlt,
  FaUser,
  FaMapMarkerAlt,
  FaClock,
  FaPlay,
  FaPause,
  FaCheck
} from 'react-icons/fa';
import Sidebar from '../../components/Sidebar/Sidebar';
import './Experiments.css';

const Experiments = () => {
  const [filterStatus, setFilterStatus] = useState('all');

  const experiments = [
    {
      id: 1,
      name: 'DNA Extraction Experiment',
      faculty: 'Dr. Sarah Wilson',
      lab: 'Biology Lab 1',
      status: 'Completed',
      date: '2024-01-15',
      time: '09:00 AM',
      duration: '2 hours',
      students: 24,
      description: 'Extract DNA from plant samples using standard extraction techniques.'
    },
    {
      id: 2,
      name: 'Spectroscopy Analysis',
      faculty: 'Prof. Michael Chen',
      lab: 'Physics Lab 2',
      status: 'In Progress',
      date: '2024-01-16',
      time: '11:30 AM',
      duration: '3 hours',
      students: 18,
      description: 'Analyze light spectra using spectrometer equipment.'
    },
    {
      id: 3,
      name: 'Chemical Synthesis Lab',
      faculty: 'Dr. Emily Rodriguez',
      lab: 'Chemistry Lab',
      status: 'Scheduled',
      date: '2024-01-17',
      time: '02:00 PM',
      duration: '4 hours',
      students: 20,
      description: 'Synthesis of organic compounds through controlled reactions.'
    },
    {
      id: 4,
      name: 'Cell Culture Study',
      faculty: 'Dr. James Peterson',
      lab: 'Biology Lab 2',
      status: 'In Progress',
      date: '2024-01-16',
      time: '10:00 AM',
      duration: '2.5 hours',
      students: 15,
      description: 'Study cell growth patterns in controlled environments.'
    },
    {
      id: 5,
      name: 'Electronics Circuit Design',
      faculty: 'Prof. Lisa Wang',
      lab: 'Electronics Lab',
      status: 'Scheduled',
      date: '2024-01-18',
      time: '09:30 AM',
      duration: '2 hours',
      students: 22,
      description: 'Design and test basic electronic circuits.'
    },
    {
      id: 6,
      name: 'Enzyme Kinetics Analysis',
      faculty: 'Dr. Robert Kim',
      lab: 'Biochemistry Lab',
      status: 'Completed',
      date: '2024-01-14',
      time: '03:00 PM',
      duration: '2 hours',
      students: 16,
      description: 'Study enzyme reaction rates under various conditions.'
    },
  ];

  const filteredExperiments = experiments.filter(exp => {
    return filterStatus === 'all' || exp.status.toLowerCase() === filterStatus;
  });

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Completed':
        return <FaCheck />;
      case 'In Progress':
        return <FaPause />;
      case 'Scheduled':
        return <FaPlay />;
      default:
        return <FaMicroscope />;
    }
  };

  const getExperimentIcon = (name) => {
    if (name.toLowerCase().includes('dna') || name.toLowerCase().includes('cell') || name.toLowerCase().includes('enzyme')) {
      return <FaAtom />;
    }
    if (name.toLowerCase().includes('chemical') || name.toLowerCase().includes('spectroscopy')) {
      return <FaFlask />;
    }
    if (name.toLowerCase().includes('electronic')) {
      return <FaVial />;
    }
    return <FaMicroscope />;
  };

  return (
    <div className="experiments-page">
      <Sidebar />

      <main className="experiments-main">
        <header className="experiments-header">
          <div className="header-left">
            <motion.h1
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="page-title"
            >
              Experiments
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="page-subtitle"
            >
              Schedule and manage laboratory experiments
            </motion.p>
          </div>
        </header>

        {/* Stats */}
        <div className="experiment-stats">
          <motion.div
            className="glass-card stat-card-mini"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <FaMicroscope className="stat-icon" />
            <div className="stat-info">
              <span className="stat-number">{experiments.length}</span>
              <span className="stat-label">Total Experiments</span>
            </div>
          </motion.div>

          <motion.div
            className="glass-card stat-card-mini completed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <FaCheck className="stat-icon" />
            <div className="stat-info">
              <span className="stat-number">{experiments.filter(e => e.status === 'Completed').length}</span>
              <span className="stat-label">Completed</span>
            </div>
          </motion.div>

          <motion.div
            className="glass-card stat-card-mini progress"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <FaPause className="stat-icon" />
            <div className="stat-info">
              <span className="stat-number">{experiments.filter(e => e.status === 'In Progress').length}</span>
              <span className="stat-label">In Progress</span>
            </div>
          </motion.div>

          <motion.div
            className="glass-card stat-card-mini scheduled"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <FaPlay className="stat-icon" />
            <div className="stat-info">
              <span className="stat-number">{experiments.filter(e => e.status === 'Scheduled').length}</span>
              <span className="stat-label">Scheduled</span>
            </div>
          </motion.div>
        </div>

        {/* Filter */}
        <div className="filter-bar">
          <FaFilter className="filter-icon" />
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Experiments</option>
            <option value="completed">Completed</option>
            <option value="in progress">In Progress</option>
            <option value="scheduled">Scheduled</option>
          </select>
        </div>

        {/* Experiments Grid */}
        <div className="experiments-grid">
          {filteredExperiments.map((experiment, index) => (
            <motion.div
              key={experiment.id}
              className="glass-card experiment-card"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8 }}
            >
              <div className="experiment-header-card">
                <div className={`experiment-icon ${experiment.status.toLowerCase().replace(' ', '-')}`}>
                  {getExperimentIcon(experiment.name)}
                </div>
                <div className={`status-pill ${experiment.status.toLowerCase().replace(' ', '-')}`}>
                  {getStatusIcon(experiment.status)}
                  {experiment.status}
                </div>
              </div>

              <div className="experiment-content">
                <h3 className="experiment-title">{experiment.name}</h3>
                <p className="experiment-description">{experiment.description}</p>

                <div className="experiment-meta">
                  <div className="meta-item">
                    <FaUser className="meta-icon" />
                    <span>{experiment.faculty}</span>
                  </div>
                  <div className="meta-item">
                    <FaMapMarkerAlt className="meta-icon" />
                    <span>{experiment.lab}</span>
                  </div>
                  <div className="meta-item">
                    <FaCalendarAlt className="meta-icon" />
                    <span>{experiment.date}</span>
                  </div>
                  <div className="meta-item">
                    <FaClock className="meta-icon" />
                    <span>{experiment.time} ({experiment.duration})</span>
                  </div>
                </div>
              </div>

              <div className="experiment-footer">
                <div className="student-count">
                  <span className="count-value">{experiment.students}</span>
                  <span className="count-label">Students</span>
                </div>
                <motion.button className="btn-view-details" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  View Details
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredExperiments.length === 0 && (
          <div className="empty-state">
            <FaMicroscope className="empty-icon" />
            <p>No experiments found</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default Experiments;
