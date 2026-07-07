import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FaCalendarAlt,
  FaChevronLeft,
  FaChevronRight,
  FaClock,
  FaFlask,
  FaUsers,
  FaMapMarkerAlt
} from 'react-icons/fa';
import Sidebar from '../../components/Sidebar/Sidebar';
import './Schedule.css';

const Schedule = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDay, setSelectedDay] = useState(null);

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDay = firstDay.getDay();
    return { daysInMonth, startingDay };
  };

  const { daysInMonth, startingDay } = getDaysInMonth(currentDate);

  const scheduledExperiments = {
    5: [{ name: 'DNA Extraction', time: '09:00 AM', lab: 'Biology Lab 1', students: 24 }],
    8: [{ name: 'Spectroscopy Analysis', time: '11:30 AM', lab: 'Physics Lab 2', students: 18 }],
    12: [
      { name: 'Chemical Synthesis', time: '02:00 PM', lab: 'Chemistry Lab', students: 20 },
      { name: 'Cell Culture Study', time: '04:00 PM', lab: 'Biology Lab 2', students: 15 }
    ],
    15: [{ name: 'Electronics Lab', time: '09:30 AM', lab: 'Electronics Lab', students: 22 }],
    18: [{ name: 'Enzyme Kinetics', time: '03:00 PM', lab: 'Biochemistry Lab', students: 16 }],
    22: [{ name: 'Titration Experiment', time: '10:00 AM', lab: 'Chemistry Lab', students: 25 }],
    25: [
      { name: 'Microscopy Lab', time: '01:00 PM', lab: 'Biology Lab 1', students: 20 },
      { name: 'Physics Practical', time: '03:30 PM', lab: 'Physics Lab 1', students: 18 }
    ],
  };

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const prevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
    setSelectedDay(null);
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
    setSelectedDay(null);
  };

  const renderCalendarDays = () => {
    const days = [];
    for (let i = 0; i < startingDay; i++) {
      days.push(<div key={`empty-${i}`} className="calendar-day empty"></div>);
    }
    for (let day = 1; day <= daysInMonth; day++) {
      const hasExperiments = scheduledExperiments[day];
      const isSelected = selectedDay === day;
      const isToday = new Date().getDate() === day &&
                      new Date().getMonth() === currentDate.getMonth() &&
                      new Date().getFullYear() === currentDate.getFullYear();
      days.push(
        <motion.div
          key={day}
          className={`calendar-day ${hasExperiments ? 'has-events' : ''} ${isSelected ? 'selected' : ''} ${isToday ? 'today' : ''}`}
          onClick={() => setSelectedDay(day)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className="day-number">{day}</span>
          {hasExperiments && (
            <div className="event-dots">
              {hasExperiments.map((_, idx) => (
                <span key={idx} className="event-dot"></span>
              ))}
            </div>
          )}
        </motion.div>
      );
    }
    return days;
  };

  const selectedExperimentList = selectedDay ? scheduledExperiments[selectedDay] || [] : [];

  return (
    <div className="schedule-page">
      <Sidebar />

      <main className="schedule-main">
        <header className="schedule-header">
          <div className="header-left">
            <motion.h1
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="page-title"
            >
              Lab Schedule
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="page-subtitle"
            >
              Plan and view laboratory timetable and experiment schedules
            </motion.p>
          </div>
        </header>

        {/* Calendar Container */
        }
        <div className="schedule-container">
          <motion.div
            className="glass-card calendar-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="calendar-header">
              <motion.button
                className="nav-btn"
                onClick={prevMonth}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <FaChevronLeft />
              </motion.button>
              <h2 className="calendar-title">
                <FaCalendarAlt className="calendar-icon" />
                {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
              </h2>
              <motion.button
                className="nav-btn"
                onClick={nextMonth}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <FaChevronRight />
              </motion.button>
            </div>

            <div className="calendar-weekdays">
              {weekDays.map(day => (
                <div key={day} className="weekday">{day}</div>
              ))}
            </div>

            <div className="calendar-grid">
              {renderCalendarDays()}
            </div>

            <div className="calendar-legend">
              <div className="legend-item">
                <span className="legend-dot today-dot"></span>
                <span>Today</span>
              </div>
              <div className="legend-item">
                <span className="legend-dot event-dot"></span>
                <span>Has Experiments</span>
              </div>
              <div className="legend-item">
                <span className="legend-dot selected-dot"></span>
                <span>Selected</span>
              </div>
            </div>
          </motion.div>

          {/* Selected Day Details */
          }
          <motion.div
            className="glass-card details-card"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="details-header">
              <h2 className="details-title">
                {selectedDay ? (
                  <>
                    {monthNames[currentDate.getMonth()]} {selectedDay}, {currentDate.getFullYear()}
                  </>
                ) : (
                  'Select a Date'
                )}
              </h2>
              {selectedDay && (
                <span className="experiment-count">
                  {selectedExperimentList.length} experiment{selectedExperimentList.length !== 1 ? 's' : ''}
                </span>
              )}
            </div>

            {selectedDay && selectedExperimentList.length > 0 ? (
              <div className="experiment-list">
                {selectedExperimentList.map((exp, index) => (
                  <motion.div
                    key={index}
                    className="experiment-item"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <div className="experiment-time-badge">
                      <FaClock />
                      <span>{exp.time}</span>
                    </div>
                    <div className="experiment-details">
                      <h3 className="experiment-name">{exp.name}</h3>
                      <div className="experiment-info">
                        <span className="info-item">
                          <FaMapMarkerAlt />
                          {exp.lab}
                        </span>
                        <span className="info-item">
                          <FaUsers />
                          {exp.students} students
                        </span>
                      </div>
                    </div>
                    <button className="btn-join">
                      <FaFlask />
                      View
                    </button>
                  </motion.div>
                ))}
              </div>
            ) : selectedDay ? (
              <div className="no-experiments">
                <FaFlask className="no-exp-icon" />
                <p>No experiments scheduled</p>
                <button className="btn-schedule">Schedule Experiment</button>
              </div>
            ) : (
              <div className="select-prompt">
                <FaCalendarAlt className="prompt-icon" />
                <p>Click on a date to view scheduled experiments</p>
              </div>
            )}
          </motion.div>
        </div>

        {/* Upcoming Experiments Section */
        }
        <motion.section
          className="upcoming-section"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h2 className="section-title">Upcoming This Week</h2>
          <div className="upcoming-grid">
            {[
              { day: 'Mon', date: 'Jan 15', name: 'DNA Extraction', time: '09:00 AM', lab: 'Biology Lab 1' },
              { day: 'Wed', date: 'Jan 17', name: 'Chemical Synthesis', time: '02:00 PM', lab: 'Chemistry Lab' },
              { day: 'Fri', date: 'Jan 19', name: 'Physics Practical', time: '11:00 AM', lab: 'Physics Lab 1' },
            ].map((item, index) => (
              <motion.div
                key={index}
                className="glass-card upcoming-card"
                whileHover={{ y: -5 }}
              >
                <div className="upcoming-date">
                  <span className="day-name">{item.day}</span>
                  <span className="date-num">{item.date.split(' ')[1]}</span>
                </div>
                <div className="upcoming-info">
                  <h3>{item.name}</h3>
                  <p><FaClock /> {item.time}</p>
                  <p><FaMapMarkerAlt /> {item.lab}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>
      </main>
    </div>
  );
};

export default Schedule;
