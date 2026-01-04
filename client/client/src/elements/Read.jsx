import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link, useParams } from 'react-router-dom';

export default function Read() {

  const [student, setStudent] = useState({});
  const { id } = useParams();

  useEffect(() => {
    axios.get(`http://localhost:5500/student/${id}`)
      .then(res => {
        setStudent(res.data);
      })
      .catch(err => console.log(err));
  }, [id]);

  return (
    <div className="container mt-4">
      <h2>Student Details</h2>

      <div className="card col-md-6">
        <div className="card-body">
          <p><strong>ID:</strong> {student.id}</p>
          <p><strong>Name:</strong> {student.name}</p>
          <p><strong>Email:</strong> {student.email}</p>
          <p><strong>Gender:</strong> {student.gender}</p>
          <p><strong>Age:</strong> {student.age}</p>

          <Link to="/home" className="btn btn-secondary">
            Back
          </Link>
        </div>
      </div>
    </div>
  );
}
