const validate = (req, res, next) => {
  const { name, nim, major, gpa, birthdate } = req.body;
  if (!name || !nim || !major || !gpa || !birthdate) {
    return res.status(400).json({ message: 'All fields are required' });
  }
  next();
};

module.exports = validate;
