import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaBuilding,
  FaCalendarAlt,
  FaEdit,
  FaSave,
  FaKey,
  FaBell,
  FaShieldAlt,
  FaCog
} from 'react-icons/fa';
import Sidebar from '../../components/Sidebar/Sidebar';
import './Profile.css';

const Profile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState('profile');
  const [profile, setProfile] = useState({
    name: 'Dr. Sarah Wilson',
    email: 'sarah.wilson@labmanager.edu',
    phone: '+1 (555) 123-4567',
    department: 'Biology Department',
    role: 'Administrator',
    employeeId: 'EMP-001',
    joinDate: 'January 15, 2022',
    specialization: 'Molecular Biology',
    labs: ['Biology Lab 1', 'Biochemistry Lab', 'Genetics Lab']
  });

  const recentActivities = [
    { action: 'Updated equipment inventory', time: '2 hours ago', icon: <FaEdit /> },
    { action: 'Added new experiment schedule', time: '5 hours ago', icon: <FaCalendarAlt /> },
    { action: 'Approved maintenance request', time: '1 day ago', icon: <FaShieldAlt /> },
    { action: 'Generated monthly report', time: '2 days ago', icon: <FaBell /> },
  ];

  const handleEditToggle = () => {
    setIsEditing(!isEditing);
  };

  const handleProfileUpdate = (e) => {
    e.preventDefault();
    setIsEditing(false);
  };

  return (
    <div className="profile-page">
      <Sidebar />

      <main className="profile-main">
        <header className="profile-header">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="page-title"
          >
            Profile Settings
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="page-subtitle"
          >
            Manage your account settings and preferences
          </motion.p>
        </header>

        <div className="profile-container">
          {/* Profile Card */}
          <motion.div
            className="glass-card profile-card-main"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="profile-card-header">
              <div className="profile-avatar-large">
                <FaUser />
              </div>
              <div className="profile-info-main">
                <h2>{profile.name}</h2>
                <span className="profile-role">{profile.role}</span>
                <span className="profile-department">{profile.department}</span>
              </div>
              <motion.button
                className="btn-edit-profile"
                onClick={handleEditToggle}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {isEditing ? <FaSave /> : <FaEdit />}
                {isEditing ? 'Save' : 'Edit Profile'}
              </motion.button>
            </div>

            <form className="profile-form" onSubmit={handleProfileUpdate}>
              <div className="form-row">
                <div className="form-group-profile">
                  <label><FaUser className="label-icon" /> Full Name</label>
                  <input
                    type="text"
                    value={profile.name}
                    onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                    className={`input-field ${isEditing ? 'editable' : ''}`}
                    disabled={!isEditing}
                  />
                </div>
                <div className="form-group-profile">
                  <label><FaEnvelope className="label-icon" /> Email</label>
                  <input
                    type="email"
                    value={profile.email}
                    onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                    className={`input-field ${isEditing ? 'editable' : ''}`}
                    disabled={!isEditing}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group-profile">
                  <label><FaPhone className="label-icon" /> Phone</label>
                  <input
                    type="tel"
                    value={profile.phone}
                    onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                    className={`input-field ${isEditing ? 'editable' : ''}`}
                    disabled={!isEditing}
                  />
                </div>
                <div className="form-group-profile">
                  <label><FaBuilding className="label-icon" /> Department</label>
                  <input
                    type="text"
                    value={profile.department}
                    onChange={(e) => setProfile({ ...profile, department: e.target.value })}
                    className={`input-field ${isEditing ? 'editable' : ''}`}
                    disabled={!isEditing}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group-profile">
                  <label>Employee ID</label>
                  <input
                    type="text"
                    value={profile.employeeId}
                    className="input-field"
                    disabled
                  />
                </div>
                <div className="form-group-profile">
                  <label><FaCalendarAlt className="label-icon" /> Join Date</label>
                  <input
                    type="text"
                    value={profile.joinDate}
                    className="input-field"
                    disabled
                  />
                </div>
              </div>

              <div className="form-group-profile full-width">
                <label>Specialization</label>
                <input
                  type="text"
                  value={profile.specialization}
                  onChange={(e) => setProfile({ ...profile, specialization: e.target.value })}
                  className={`input-field ${isEditing ? 'editable' : ''}`}
                  disabled={!isEditing}
                />
              </div>

              <div className="form-group-profile full-width">
                <label>Assigned Labs</label>
                <div className="labs-list">
                  {profile.labs.map((lab, index) => (
                    <span key={index} className="lab-badge">{lab}</span>
                  ))}
                </div>
              </div>
            </form>
          </motion.div>

          {/* Activity and Settings */}
          <div className="sidebar-cards">
            {/* Recent Activity */}
            <motion.div
              className="glass-card activity-card-profile"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h3>Recent Activity</h3>
              <div className="activity-list-profile">
                {recentActivities.map((activity, index) => (
                  <motion.div
                    key={index}
                    className="activity-item-profile"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <div className="activity-icon">{activity.icon}</div>
                    <div className="activity-content-profile">
                      <span className="activity-action">{activity.action}</span>
                      <span className="activity-time">{activity.time}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Quick Settings */}
            <motion.div
              className="glass-card settings-card"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <h3><FaCog className="settings-title-icon" /> Quick Settings</h3>
              <div className="settings-list">
                <div className="setting-item">
                  <div className="setting-info">
                    <FaBell className="setting-icon" />
                    <span>Notifications</span>
                  </div>
                  <label className="toggle-switch">
                    <input type="checkbox" defaultChecked />
                    <span className="slider"></span>
                  </label>
                </div>
                <div className="setting-item">
                  <div className="setting-info">
                    <FaEnvelope className="setting-icon" />
                    <span>Email Alerts</span>
                  </div>
                  <label className="toggle-switch">
                    <input type="checkbox" defaultChecked />
                    <span className="slider"></span>
                  </label>
                </div>
                <div className="setting-item">
                  <div className="setting-info">
                    <FaShieldAlt className="setting-icon" />
                    <span>Two-Factor Auth</span>
                  </div>
                  <label className="toggle-switch">
                    <input type="checkbox" />
                    <span className="slider"></span>
                  </label>
                </div>
              </div>

              <div className="settings-actions">
                <motion.button
                  className="btn-setting"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <FaKey />
                  Change Password
                </motion.button>
                <motion.button
                  className="btn-setting danger"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Sign Out
                </motion.button>
              </div>
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Profile;
