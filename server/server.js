const express = require('express');
const mysql = require('mysql');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

const port = 5500;

// MySQL connection
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "password",
    database: "studentsdb"
});

db.connect(err => {
    if (err) {
        console.log("DB connection failed:", err);
    } else {
        console.log("MySQL Connected");
    }
});

// 👉 INSERT student
app.post('/add_user', (req, res) => {
    const sql = "INSERT INTO student (name, email, gender, age) VALUES (?, ?, ?, ?)";
    const values = [
        req.body.name,
        req.body.email,
        req.body.gender,
        req.body.age
    ];

    db.query(sql, values, (err, result) => {
        if (err) {
            console.log(err);
            return res.status(500).json(err);
        }
        return res.json({ success: "Student added successfully" });
    });
});

// 👉 GET all students
app.get('/students', (req, res) => {
    const sql = "SELECT * FROM student";
    db.query(sql, (err, result) => {
        if (err) {
            console.log(err);
            return res.status(500).json(err);
        }
        return res.json(result);
    });
});
// GET single student by ID
app.get('/student/:id', (req, res) => {
    const sql = "SELECT * FROM student WHERE id = ?";
    db.query(sql, [req.params.id], (err, result) => {
        if (err) return res.status(500).json(err);
        return res.json(result[0]);
    });
});
// UPDATE student
app.put('/update/:id', (req, res) => {
    const sql = `
      UPDATE student 
      SET name = ?, email = ?, gender = ?, age = ?
      WHERE id = ?
    `;

    const values = [
        req.body.name,
        req.body.email,
        req.body.gender,
        req.body.age,
        req.params.id
    ];

    db.query(sql, values, (err, result) => {
        if (err) return res.status(500).json(err);
        return res.json({ success: "Student updated successfully" });
    });
});
// DELETE student
app.delete('/delete/:id', (req, res) => {
    const sql = "DELETE FROM student WHERE id = ?";
    db.query(sql, [req.params.id], (err, result) => {
        if (err) return res.status(500).json(err);
        return res.json({ success: "Student deleted successfully" });
    });
});

app.listen(port, () => {
    console.log("Server running on port " + port);
});
