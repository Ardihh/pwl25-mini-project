const Student = require('../models/studentModel');

exports.getAllStudents = async (req, res, next) => {
  try {
    const data = await Student.getAllStudents();
    res.json({ status: 'success', data });
  } catch (err) {
    next(err);
  }
};

exports.getStudentById = async (req, res, next) => {
  try {
    const id = req.params.id;
    const data = await Student.getStudentById(id);
    if (!data) return res.status(404).json({ message: 'Student not found' });
    res.json({ status: 'success', data });
  } catch (err) {
    next(err);
  }
};

exports.createStudent = async (req, res, next) => {
  try {
    const data = await Student.createStudent(req.body);
    res.status(201).json({ status: 'success', data });
  } catch (err) {
    next(err);
  }
};

exports.updateStudent = async (req, res, next) => {
  try {
    const id = req.params.id;
    const data = await Student.updateStudent(id, req.body);
    res.json({ status: 'success', data });
  } catch (err) {
    next(err);
  }
};

exports.deleteStudent = async (req, res, next) => {
  try {
    const id = req.params.id;
    await Student.deleteStudent(id);
    res.json({
      status: 'success',
      message: 'Student deleted successfully'
    });
  } catch (err) {
    next(err);
  }
};


