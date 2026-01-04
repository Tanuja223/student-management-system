import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function Home() {

  const [data, setData] = useState([]);
  const [deleteId, setDeleteId] = useState(null);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = () => {
    axios.get("http://localhost:5500/students")
      .then(res => setData(res.data))
      .catch(err => console.log(err));
  };

  const confirmDelete = () => {
    axios.delete(`http://localhost:5500/delete/${deleteId}`)
      .then(() => {
        setDeleteId(null);
        fetchStudents();
      })
      .catch(err => console.log(err));
  };

  return (
    <div className="container mt-4">
      <h3>Students</h3>

      <div className="d-flex justify-content-end mb-3">
        <Link to="/create" className="btn btn-success">
          Add Student
        </Link>
      </div>

      <table className="table table-bordered table-striped">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Gender</th>
            <th>Age</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {data.length > 0 ? (
            data.map(student => (
              <tr key={student.id}>
                <td>{student.id}</td>
                <td>{student.name}</td>
                <td>{student.email}</td>
                <td>{student.gender}</td>
                <td>{student.age}</td>
                <td>
                  <Link
                    to={`/read/${student.id}`}
                    className="btn btn-info btn-sm mx-1"
                  >
                    Read
                  </Link>

                  <Link
                    to={`/edit/${student.id}`}
                    className="btn btn-warning btn-sm mx-1"
                  >
                    Edit
                  </Link>

                  <button
                    className="btn btn-danger btn-sm mx-1"
                    onClick={() => setDeleteId(student.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" className="text-center">
                No students found
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* 🔴 CENTERED DELETE CONFIRMATION BOX */}
      {deleteId && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 1000
          }}
        >
          <div className="card p-4 text-center" style={{ width: "350px" }}>
            <h5>Confirm Delete</h5>
            <p>Are you sure you want to delete this student?</p>

            <div className="d-flex justify-content-center mt-3">
              <button
                className="btn btn-danger mx-2"
                onClick={confirmDelete}
              >
                Delete
              </button>

              <button
                className="btn btn-secondary"
                onClick={() => setDeleteId(null)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Home;
