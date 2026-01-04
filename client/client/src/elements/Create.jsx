import React, { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';

export default function Create() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    gender: "",
    age: ""
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    axios.post("http://localhost:5500/add_user", formData)
      .then(() => {
        navigate("/home");
      })
      .catch(err => console.log(err));
  };

  return (
    <div className="container mt-5">

      {/* 🔹 Page Header */}
      <div className="text-center mb-4">
        <h2 className="fw-bold">Add New Student</h2>
        <p className="text-muted">
          Enter student details to add them to the system
        </p>
      </div>

      {/* 🔹 Card Form */}
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow-lg border-0">

            <div className="card-body p-4">

              <div className="d-flex justify-content-end mb-3">
                <Link to="/home" className="btn btn-outline-success btn-sm">
                  View Students
                </Link>
              </div>

              <form onSubmit={handleSubmit}>

                {/* Name */}
                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Student Name
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    name="name"
                    placeholder="Enter full name"
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* Email */}
                <div className="mb-3">
                  <label className="form-label fw-semibold">
                  Email Address
                  </label>
                  <input
                    type="email"
                    className="form-control"
                    name="email"
                    placeholder="Enter email"
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* Gender */}
                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Gender
                  </label>
                  <select
                    className="form-select"
                    name="gender"
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                {/* Age */}
                <div className="mb-4">
                  <label className="form-label fw-semibold">
                    Age
                  </label>
                  <input
                    type="number"
                    className="form-control"
                    name="age"
                    placeholder="Enter age"
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="btn btn-primary w-100 fw-semibold"
                >
                Add Student
                </button>

              </form>

            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
