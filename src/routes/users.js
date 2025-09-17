const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { authenticate } = require('../middleware/auth');
const { uploadAvatar } = require('../middleware/upload');
const { validate } = require('../middleware/validation');
const Joi = require('joi');

// Validation schemas
const updateProfileSchema = Joi.object({
  firstName: Joi.string().max(50),
  lastName: Joi.string().max(50),
  bio: Joi.string().max(500)
});

// Update user profile
const forgotPasswordSchema = Joi.object({
  email: Joi.string().email().required()
});

const resetPasswordSchema = Joi.object({
  token: Joi.string().required(),
  password: Joi.string().min(8).required()
});

// User routes
router.get('/profile', authenticate, userController.getProfile);
router.put('/profile', authenticate, uploadAvatar, validate(updateProfileSchema), userController.updateProfile);
router.get('/:id', userController.getUserById);
router.post('/forgot-password', validate(forgotPasswordSchema), userController.forgotPassword);
router.post('/reset-password', validate(resetPasswordSchema), userController.resetPassword);
router.get('/export/data', authenticate, userController.exportUserData);

module.exports = router;