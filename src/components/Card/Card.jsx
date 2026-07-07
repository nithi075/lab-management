import { motion } from 'framer-motion';
import './Card.css';

const Card = ({ icon, title, value, subtitle, trend, trendValue, color = 'blue', onClick }) => {
  const colorClasses = {
    blue: 'card-blue',
    purple: 'card-purple',
    green: 'card-green',
    orange: 'card-orange',
    red: 'card-red',
    cyan: 'card-cyan'
  };

  return (
    <motion.div
      className={`glass-card stat-card ${colorClasses[color]}`}
      whileHover={{ scale: 1.02, y: -5 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      onClick={onClick}
      style={{ cursor: onClick ? 'pointer' : 'default' }}
    >
      <div className="card-content">
        <div className="card-header">
          <div className={`card-icon ${colorClasses[color]}`}>
            {icon}
          </div>
          {trend && (
            <div className={`card-trend ${trend === 'up' ? 'trend-up' : 'trend-down'}`}>
              {trend === 'up' ? '↑' : '↓'} {trendValue}
            </div>
          )}
        </div>
        <div className="card-body">
          <h3 className="card-title">{title}</h3>
          <p className="card-value">{value}</p>
          {subtitle && <p className="card-subtitle">{subtitle}</p>}
        </div>
      </div>
      <div className="card-glow"></div>
    </motion.div>
  );
};

export default Card;
