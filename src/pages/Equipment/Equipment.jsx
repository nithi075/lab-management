import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FaFlask,
  FaPlus,
  FaSearch,
  FaFilter,
  FaEdit,
  FaTrash,
  FaTimes,
  FaSave,
  FaMicroscope,
  FaVial,
  FaThermometerHalf
} from 'react-icons/fa';
import Sidebar from '../../components/Sidebar/Sidebar';
import './Equipment.css';

const Equipment = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [equipment, setEquipment] = useState([
    { id: 'EQ-001', name: 'Optical Microscope', quantity: 15, status: 'Available', condition: 'Excellent' },
    { id: 'EQ-002', name: 'Digital Balance', quantity: 8, status: 'In Use', condition: 'Good' },
    { id: 'EQ-003', name: 'Centrifuge Machine', quantity: 5, status: 'Available', condition: 'Excellent' },
    { id: 'EQ-004', name: 'Spectrophotometer', quantity: 3, status: 'Maintenance', condition: 'Fair' },
    { id: 'EQ-005', name: 'Bunsen Burner', quantity: 25, status: 'Available', condition: 'Good' },
    { id: 'EQ-006', name: 'pH Meter', quantity: 10, status: 'In Use', condition: 'Excellent' },
    { id: 'EQ-007', name: 'Hot Plate', quantity: 12, status: 'Available', condition: 'Good' },
    { id: 'EQ-008', name: 'Water Bath', quantity: 4, status: 'Maintenance', condition: 'Fair' },
    { id: 'EQ-009', name: 'Incubator', quantity: 6, status: 'In Use', condition: 'Excellent' },
    { id: 'EQ-010', name: 'Autoclave', quantity: 2, status: 'Available', condition: 'Good' },
  ]);

  const [formData, setFormData] = useState({
    name: '',
    quantity: '',
    status: 'Available',
    condition: 'Good'
  });

  const filteredEquipment = equipment.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || item.status.toLowerCase() === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editItem) {
      setEquipment(equipment.map(item =>
        item.id === editItem.id ? { ...item, ...formData } : item
      ));
    } else {
      const newEquipment = {
        id: `EQ-${String(equipment.length + 1).padStart(3, '0')}`,
        ...formData,
        quantity: parseInt(formData.quantity)
      };
      setEquipment([...equipment, newEquipment]);
    }
    closeModal();
  };

  const openModal = (item = null) => {
    if (item) {
      setEditItem(item);
      setFormData({
        name: item.name,
        quantity: item.quantity.toString(),
        status: item.status,
        condition: item.condition
      });
    } else {
      setEditItem(null);
      setFormData({ name: '', quantity: '', status: 'Available', condition: 'Good' });
    }
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditItem(null);
    setFormData({ name: '', quantity: '', status: 'Available', condition: 'Good' });
  };

  const deleteEquipment = (id) => {
    setEquipment(equipment.filter(item => item.id !== id));
  };

  return (
    <div className="equipment-page">
      <Sidebar />

      <main className="equipment-main">
        <header className="equipment-header">
          <div className="header-left">
            <motion.h1
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="page-title"
            >
              Equipment Management
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="page-subtitle"
            >
              Track and manage laboratory equipment inventory
            </motion.p>
          </div>
        </header>

        {/* Actions Bar */}
        <div className="actions-bar">
          <div className="search-filter-wrapper">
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
                <option value="available">Available</option>
                <option value="in use">In Use</option>
                <option value="maintenance">Maintenance</option>
              </select>
            </div>
          </div>

          <motion.button
            className="btn-add-equipment"
            onClick={() => openModal()}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <FaPlus />
            Add Equipment
          </motion.button>
        </div>

        {/* Equipment Stats */}
        <div className="equipment-stats">
          <div className="stat-mini glass-card">
            <FaMicroscope className="stat-icon" />
            <div className="stat-info">
              <span className="stat-number">{equipment.length}</span>
              <span className="stat-text">Total Items</span>
            </div>
          </div>
          <div className="stat-mini glass-card available">
            <FaVial className="stat-icon" />
            <div className="stat-info">
              <span className="stat-number">{equipment.filter(e => e.status === 'Available').length}</span>
              <span className="stat-text">Available</span>
            </div>
          </div>
          <div className="stat-mini glass-card in-use">
            <FaThermometerHalf className="stat-icon" />
            <div className="stat-info">
              <span className="stat-number">{equipment.filter(e => e.status === 'In Use').length}</span>
              <span className="stat-text">In Use</span>
            </div>
          </div>
          <div className="stat-mini glass-card maintenance">
            <FaFlask className="stat-icon" />
            <div className="stat-info">
              <span className="stat-number">{equipment.filter(e => e.status === 'Maintenance').length}</span>
              <span className="stat-text">Maintenance</span>
            </div>
          </div>
        </div>

        {/* Equipment Table */}
        <motion.div
          className="glass-card table-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Equipment Name</th>
                  <th>ID</th>
                  <th>Quantity</th>
                  <th>Status</th>
                  <th>Condition</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredEquipment.map((item, index) => (
                  <motion.tr
                    key={item.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.03 }}
                  >
                    <td className="equipment-name">
                      <span className="equipment-icon"><FaFlask /></span>
                      {item.name}
                    </td>
                    <td className="equipment-id">{item.id}</td>
                    <td className="equipment-quantity">{item.quantity}</td>
                    <td>
                      <span className={`status-badge status-${item.status.toLowerCase().replace(' ', '-')}`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="equipment-condition">{item.condition}</td>
                    <td className="actions-cell">
                      <motion.button
                        className="btn-action btn-edit"
                        onClick={() => openModal(item)}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <FaEdit />
                      </motion.button>
                      <motion.button
                        className="btn-action btn-delete"
                        onClick={() => deleteEquipment(item.id)}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <FaTrash />
                      </motion.button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>

            {filteredEquipment.length === 0 && (
              <div className="empty-state">
                <FaFlask className="empty-icon" />
                <p>No equipment found</p>
              </div>
            )}
          </div>
        </motion.div>
      </main>

      {/* Add/Edit Modal */}
      {showModal && (
        <motion.div
          className="modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={closeModal}
        >
          <motion.div
            className="modal-content"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <h2>{editItem ? 'Edit Equipment' : 'Add New Equipment'}</h2>
              <button className="modal-close" onClick={closeModal}>
                <FaTimes />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="modal-form">
              <div className="form-group">
                <label>Equipment Name</label>
                <input
                  type="text"
                  className="input-field"
                  placeholder="Enter equipment name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label>Quantity</label>
                <input
                  type="number"
                  className="input-field"
                  placeholder="Enter quantity"
                  value={formData.quantity}
                  onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                  required
                  min="0"
                />
              </div>

              <div className="form-group">
                <label>Status</label>
                <select
                  className="input-field"
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                >
                  <option value="Available">Available</option>
                  <option value="In Use">In Use</option>
                  <option value="Maintenance">Maintenance</option>
                </select>
              </div>

              <div className="form-group">
                <label>Condition</label>
                <select
                  className="input-field"
                  value={formData.condition}
                  onChange={(e) => setFormData({ ...formData, condition: e.target.value })}
                >
                  <option value="Excellent">Excellent</option>
                  <option value="Good">Good</option>
                  <option value="Fair">Fair</option>
                  <option value="Poor">Poor</option>
                </select>
              </div>

              <div className="modal-actions">
                <button type="button" className="btn-cancel" onClick={closeModal}>
                  Cancel
                </button>
                <motion.button
                  type="submit"
                  className="btn-submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <FaSave />
                  {editItem ? 'Update' : 'Save'}
                </motion.button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};

export default Equipment;
