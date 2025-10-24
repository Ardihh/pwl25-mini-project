const pool = require('../config/db');

// ambil semua data
exports.getAllStudents = async () => {
  const [rows] = await pool.query('SELECT * FROM students');
  return rows;
};

// ambil 1 data by id
exports.getStudentById = async (id) => {
  const [rows] = await pool.query('SELECT * FROM students WHERE id = ?', [id]);
  return rows[0];
};

// tambah data
exports.createStudent = async (student) => {
  const { name, nim, major, gpa, birthdate } = student;
  const [result] = await pool.query(
    'INSERT INTO students (name, nim, major, gpa, birthdate) VALUES (?, ?, ?, ?, ?)',
    [name, nim, major, gpa, birthdate]
  );
  return { id: result.insertId, ...student };
};

// update data
exports.updateStudent = async (id, student) => {
  const { name, nim, major, gpa, birthdate } = student;
  await pool.query(
    'UPDATE students SET name=?, nim=?, major=?, gpa=?, birthdate=? WHERE id=?',
    [name, nim, major, gpa, birthdate, id]
  );
  return { id, ...student };
};
   
// hapus data
exports.deleteStudent = async (id) => {
  await pool.query('DELETE FROM students WHERE id = ?', [id]);
  return true;
};
