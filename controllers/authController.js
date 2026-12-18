const jwt = require('jsonwebtoken');
const AdminUser = require('../models/AdminUser');

const generateToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET || 'christvilla_secret_key', {
    expiresIn: '7d',
  });

exports.login = async (req, res, next) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res
        .status(400)
        .json({ message: 'Please provide both username and password' });
    }

    const user = await AdminUser.findOne({ username: username.trim() });
    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({ message: 'Invalid username or password' });
    }

    return res.json({
      _id: user._id,
      username: user.username,
      role: user.role,
      token: generateToken(user._id),
    });
  } catch (error) {
    next(error);
  }
};

exports.getMe = async (req, res) => {
  return res.json(req.admin);
};

exports.changePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body;
    if (!currentPassword || !newPassword || newPassword.length < 3) {
      return res
        .status(400)
        .json({ message: 'Please provide current and valid new password' });
    }
    const user = await AdminUser.findById(req.admin._id);
    if (!(await user.matchPassword(currentPassword))) {
      return res.status(401).json({ message: 'Current password is incorrect' });
    }
    user.password = newPassword;
    await user.save();
    return res.json({ message: 'Password updated successfully' });
  } catch (error) {
    next(error);
  }
};
