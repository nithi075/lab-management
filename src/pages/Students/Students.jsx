import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FaUserGraduate,
  FaSearch,
  FaEdit,
  FaTrash,
  FaPlus,
} from "react-icons/fa";

import "./Students.css";

const Students = () => {
  const [students] = useState([
    {
      id: "STU-001",
      name: "Arun Kumar",
      department: "Computer Science",
      year: 3,
      attendance: 92,
      performance: "A",
    },
    {
      id: "STU-002",
      name: "Priya Lakshmi",
      department: "Biology",
      year: 2,
      attendance: 88,
      performance: "A-",
    },
    {
      id: "STU-003",
      name: "Vignesh Raj",
      department: "Chemistry",
      year: 4,
      attendance: 95,
      performance: "A+",
    },
    {
      id: "STU-004",
      name: "Kavya Sree",
      department: "Physics",
      year: 1,
      attendance: 78,
      performance: "B+",
    },
    {
      id: "STU-005",
      name: "Santhosh Kumar",
      department: "Computer Science",
      year: 2,
      attendance: 85,
      performance: "A",
    },
    {
      id: "STU-006",
      name: "Divya Bharathi",
      department: "Biology",
      year: 3,
      attendance: 91,
      performance: "A",
    },
    {
      id: "STU-007",
      name: "Harish Kannan",
      department: "Chemistry",
      year: 2,
      attendance: 82,
      performance: "B",
    },
    {
      id: "STU-008",
      name: "Meena Priyadharshini",
      department: "Physics",
      year: 4,
      attendance: 97,
      performance: "A+",
    },
    {
      id: "STU-009",
      name: "Naveen Prakash",
      department: "Computer Science",
      year: 1,
      attendance: 75,
      performance: "B-",
    },
    {
      id: "STU-010",
      name: "Swetha Ram",
      department: "Biology",
      year: 3,
      attendance: 89,
      performance: "A-",
    },
  ]);

  return (
    <motion.div
      className="students-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >

      <div className="page-header">
        <div>
          <h1>
            <FaUserGraduate /> Student Management
          </h1>

          <p>
            Manage laboratory student records and performance
          </p>
        </div>

        <button className="add-btn">
          <FaPlus />
          Add Student
        </button>
      </div>


      <div className="search-box">
        <FaSearch />

        <input
          type="text"
          placeholder="Search students..."
        />
      </div>


      <div className="students-table">

        <table>

          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Department</th>
              <th>Year</th>
              <th>Attendance</th>
              <th>Performance</th>
              <th>Action</th>
            </tr>
          </thead>


          <tbody>

            {students.map((student, index) => (

              <tr key={index}>

                <td>{student.id}</td>

                <td>
                  <div className="student-info">
                    <div className="student-avatar">
                      {student.name.charAt(0)}
                    </div>

                    {student.name}
                  </div>
                </td>


                <td>{student.department}</td>

                <td>
                  {student.year} Year
                </td>


                <td>

                  <div className="progress">

                    <div
                      className="progress-bar"
                      style={{
                        width:
                          student.attendance + "%",
                      }}
                    >
                    </div>

                  </div>

                  <span>
                    {student.attendance}%
                  </span>

                </td>


                <td>
                  <span className="grade">
                    {student.performance}
                  </span>
                </td>


                <td>

                  <button className="edit">
                    <FaEdit />
                  </button>

                  <button className="delete">
                    <FaTrash />
                  </button>

                </td>


              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </motion.div>
  );
};

export default Students;