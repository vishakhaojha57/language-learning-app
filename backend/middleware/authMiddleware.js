const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      // Extract token
      token = req.headers.authorization.split(' ')[1];

      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Attach user to req.user (excluding password)
      const user = await User.findById(decoded.id).select('-password');
      if (!user) {
        return res.status(401).json({
          success: false,
          message: 'User not found',
        });
      }

      req.user = user;
      return next();
    } catch (error) {
      console.error('JWT verification error:', error);
      return res.status(401).json({
        success: false,
        message: 'Not authorized, token failed',
        error: error.message,
      });
    }
  }

  // Support user-id header fallback for dev/testing backward compatibility if authorization header is absent
  const devUserId = req.headers['user-id'] || req.query?.userId || req.body?.userId;
  if (!token && devUserId) {
    try {
      const user = await User.findById(devUserId).select('-password');
      if (user) {
        req.user = user;
        return next();
      }
    } catch (err) {
      // Ignore cast errors, let standard validation catch it
    }
  }

  if (!req.user) {
    return res.status(401).json({
      success: false,
      message: 'Not authorized, no token or user identity provided',
    });
  }
};

module.exports = { protect };
