const { User } = require('../models');
const { generateAccessToken, generateRefreshToken, verifyRefreshToken } = require('../utils/jwt');
const { comparePassword } = require('../utils/password');

const register = async (userData) => {
  const { username, email, password } = userData;
  
  // Check if user already exists
  const existingUser = await User.findOne({
    where: {
      [require('sequelize').Op.or]: [
        { email },
        { username }
      ]
    }
  });
  
  if (existingUser) {
    throw new Error('User already exists');
  }
  
  // Create new user
  const user = await User.create({
    username,
    email,
    password
  });
  
  // Generate tokens
  const accessToken = generateAccessToken({ id: user.id, email: user.email, role: user.role });
  const refreshToken = generateRefreshToken({ id: user.id });
  
  // Save refresh token to database
  user.refreshToken = refreshToken;
  await user.save();
  
  return {
    user: {
      id: user.id,
      username: user.username,
      email: user.email,
      role: user.role
    },
    accessToken,
    refreshToken
  };
};

const login = async (credentials) => {
  const { email, password } = credentials;
  
  // Find user by email
  const user = await User.findOne({ where: { email } });
  
  if (!user) {
    throw new Error('Invalid credentials');
  }
  
  // Check password
  const isPasswordValid = await comparePassword(password, user.password);
  
  if (!isPasswordValid) {
    throw new Error('Invalid credentials');
  }
  
  // Generate tokens
  const accessToken = generateAccessToken({ id: user.id, email: user.email, role: user.role });
  const refreshToken = generateRefreshToken({ id: user.id });
  
  // Save refresh token to database
  user.refreshToken = refreshToken;
  await user.save();
  
  return {
    user: {
      id: user.id,
      username: user.username,
      email: user.email,
      role: user.role
    },
    accessToken,
    refreshToken
  };
};

const refreshToken = async (refreshToken) => {
  try {
    // Verify refresh token
    const decoded = verifyRefreshToken(refreshToken);
    
    // Find user by id
    const user = await User.findByPk(decoded.id);
    
    if (!user || user.refreshToken !== refreshToken) {
      throw new Error('Invalid refresh token');
    }
    
    // Generate new access token
    const newAccessToken = generateAccessToken({ 
      id: user.id, 
      email: user.email, 
      role: user.role 
    });
    
    return {
      accessToken: newAccessToken
    };
  } catch (error) {
    throw new Error('Invalid refresh token');
  }
};

const logout = async (userId) => {
  const user = await User.findByPk(userId);
  
  if (user) {
    user.refreshToken = null;
    await user.save();
  }
  
  return { success: true };
};

module.exports = {
  register,
  login,
  refreshToken,
  logout
};