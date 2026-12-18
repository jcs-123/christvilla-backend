const jwt = require('jsonwebtoken');
const AdminUser = require('../models/AdminUser');

const protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(
        token,
        process.env.JWT_SECRET || 'christvilla_secret_key'
      );

      req.admin = await AdminUser.findById(decoded.id).select('-password');
      if (!req.admin) {
        return res
          .status(401)
          .json({ message: 'Not authorized, admin user not found' });
      }
      return next();
    } catch (error) {
      return res
        .status(401)
        .json({ message: 'Not authorized, token failed or expired' });
    }
  }

  return res.status(401).json({ message: 'Not authorized, no token provided' });
};

module.exports = { protect };
