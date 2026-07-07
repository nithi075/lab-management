import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FaClipboardList,
  FaSearch,
  FaCalendarAlt,
  FaCheckCircle,
  FaTimesCircle,
  FaUserGraduate,
} from "react-icons/fa";

import "./Attendance.css";

const Attendance = () => {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split("T")[0]);
  const [searchTerm, setSearchTerm] = useState("");
  const [attendanceRecords, setAttendanceRecords] = useState([
    { id: "STU-001", name: "Arun Kumar", department: "CS", experiment: "DNA Extraction", status: "present", time: "09:02 AM" },
    { id: "STU-002", name: "Priya Lakshmi", department: "Bio", experiment: "DNA Extraction", status: "present", time: "09:05 AM" },
    { id: "STU-003", name: "Vignesh Raj", department: "Chem", experiment: "Chemical Synthesis", status: "absent", time: "-" },
    { id: "STU-004", name: "Kavya Sree", department: "Phys", experiment: "Spectroscopy", status: "present", time: "09:10 AM" },
    { id: "STU-005", name: "Santhosh Kumar", department: "CS", experiment: "DNA Extraction", status: "late", time: "09:25 AM" },
    { id: "STU-006", name: "Divya Bharathi", department: "Bio", experiment: "Cell Culture", status: "present", time: "09:03 AM" },
    { id: "STU-007", name: "Harish Kannan", department: "Chem", experiment: "Chemical Synthesis", status: "present", time: "09:08 AM" },
    { id: "STU-008", name: "Meena Priyadharshini", department: "Phys", experiment: "Spectroscopy", status: "absent", time: "-" },
    { id: "STU-009", name: "Naveen Prakash", department: "CS", experiment: "DNA Extraction", status: "present", time: "09:00 AM" },
    { id: "STU-010", name: "Swetha Ram", department: "Bio", experiment: "Cell Culture", status: "late", time: "09:32 AM" },
  ]);

  const filteredRecords = attendanceRecords.filter((record) => {
    return (
      record.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.id.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  const toggleStatus = (id, currentStatus) => {
    const statusOrder = ["present", "absent", "late"];
    const currentIndex = statusOrder.indexOf(currentStatus);
    const nextIndex = (currentIndex + 1) % statusOrder.length;
    setAttendanceRecords(
      attendanceRecords.map((record) =>
        record.id === id
          ? {
              ...record,
              status: statusOrder[nextIndex],
              time:
                statusOrder[nextIndex] === "absent"
                  ? "-"
                  : new Date().toLocaleTimeString("en-US", {
                      hour: "2-digit",
                      minute: "2-digit",
                    }),
            }
          : record
      )
    );
  };

  const stats = {
    total: attendanceRecords.length,
    present: attendanceRecords.filter((r) => r.status === "present").length,
    absent: attendanceRecords.filter((r) => r.status === "absent").length,
    late: attendanceRecords.filter((r) => r.status === "late").length,
  };

  return (
    <motion.div
      className="attendance-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div className="page-header">
        <div>
          <h1>
            <FaClipboardList /> Attendance Management
          </h1>
          <p>Track and manage student attendance for lab sessions</p>
        </div>
      </div>

      <div className="attendance-top">
        <div className="date-selector">
          <FaCalendarAlt className="calendar-icon" />
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="date-input"
          />
        </div>

        <div className="attendance-stats-mini">
          <div className="stat-badge total">
            <span className="badge-value">{stats.total}</span>
            <span className="badge-label">Total</span>
          </div>
          <div className="stat-badge present">
            <FaCheckCircle className="badge-icon" />
            <span className="badge-value">{stats.present}</span>
            <span className="badge-label">Present</span>
          </div>
          <div className="stat-badge absent">
            <FaTimesCircle className="badge-icon" />
            <span className="badge-value">{stats.absent}</span>
            <span className="badge-label">Absent</span>
          </div>
          <div className="stat-badge late">
            <span className="badge-value">{stats.late}</span>
            <span className="badge-label">Late</span>
          </div>
        </div>
      </div>

      <div className="search-box">
        <FaSearch />
        <input
          type="text"
          placeholder="Search students..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="attendance-table">
        <table>
          <thead>
            <tr>
              <th>Student</th>
              <th>ID</th>
              <th>Department</th>
              <th>Experiment</th>
              <th>Status</th>
              <th>Time</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredRecords.map((record, index) => (
              <tr key={index}>
                <td>
                  <div className="student-info">
                    <div className="student-avatar">
                      {record.name.charAt(0)}
                    </div>
                    {record.name}
                  </div>
                </td>
                <td>{record.id}</td>
                <td>{record.department}</td>
                <td>{record.experiment}</td>
                <td>
                  <span className={`status-badge ${record.status}`}>
                    {record.status === "present" && <FaCheckCircle />}
                    {record.status === "absent" && <FaTimesCircle />}
                    {record.status.charAt(0).toUpperCase() + record.status.slice(1)}
                  </span>
                </td>
                <td>{record.time}</td>
                <td>
                  <button
                    className="btn-toggle"
                    onClick={() => toggleStatus(record.id, record.status)}
                  >
                    Toggle
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mark-all-section">
        <button className="btn-mark-all present">
          <FaCheckCircle />
          Mark All Present
        </button>
        <button className="btn-mark-all absent">
          <FaTimesCircle />
          Mark All Absent
        </button>
      </div>
    </motion.div>
  );
};

export default Attendance;
