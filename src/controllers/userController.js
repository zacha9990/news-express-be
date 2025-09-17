const {
    User
} = require('../models');
const {
    sendPasswordResetEmail
} = require('../services/emailService');
const crypto = require('crypto');

const getProfile = async (req, res, next) => {
    try {
        const user = await User.findByPk(req.user.id, {
            attributes: ['id', 'username', 'email', 'role', 'avatar', 'firstName', 'lastName', 'bio']
        });

        if (!user) {
            return res.status(404).json({
                success: false,
                error: 'User not found'
            });
        }

        res.status(200).json({
            success: true,
            data: user
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
};

const updateProfile = async (req, res) => {
    try {
        const {
            firstName,
            lastName,
            bio
        } = req.body;

        const user = await User.findByPk(req.user.id);

        if (!user) {
            return res.status(404).json({
                success: false,
                error: 'User not found'
            });
        }

        // Update user fields
        if (firstName) user.firstName = firstName;
        if (lastName) user.lastName = lastName;
        if (bio !== undefined) user.bio = bio;

        // Handle avatar upload if exists
        if (req.file) {
            user.avatar = `/uploads/avatars/${req.file.filename}`;
        }

        await user.save();

        res.status(200).json({
            success: true,
            data: {
                id: user.id,
                username: user.username,
                email: user.email,
                role: user.role,
                avatar: user.avatar,
                firstName: user.firstName,
                lastName: user.lastName,
                bio: user.bio
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
};

// Get user by ID
const getUserById = async (req, res) => {
    try {
        const {
            id
        } = req.params;

        const user = await User.findByPk(id, {
            attributes: ['id', 'username', 'role', 'avatar', 'firstName', 'lastName', 'bio']
        });

        if (!user) {
            return res.status(404).json({
                success: false,
                error: 'User not found'
            });
        }

        res.status(200).json({
            success: true,
            data: user
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
};

// Request password reset
const forgotPassword = async (req, res) => {
    try {
        const {
            email
        } = req.body;

        const user = await User.findOne({
            where: {
                email
            }
        });

        if (!user) {
            return res.status(404).json({
                success: false,
                error: 'No user found with that email'
            });
        }

        // Generate reset token
        const resetToken = crypto.randomBytes(20).toString('hex');

        // Hash token and set to resetPasswordToken field
        user.passwordResetToken = crypto
            .createHash('sha256')
            .update(resetToken)
            .digest('hex');

        // Set token expire time (1 hour)
        user.passwordResetExpires = Date.now() + 3600000;

        await user.save();

        // Send reset email
        const emailSent = await sendPasswordResetEmail(user, resetToken);

        if (!emailSent) {
            return res.status(500).json({
                success: false,
                error: 'Error sending password reset email'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Password reset email sent'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
};

// Reset password
const resetPassword = async (req, res) => {
    try {
        const {
            token,
            password
        } = req.body;

        // Hash token to compare with stored hash
        const hashedToken = crypto
            .createHash('sha256')
            .update(token)
            .digest('hex');

        // Find user by reset token and check if token is not expired
        const user = await User.findOne({
            where: {
                passwordResetToken: hashedToken,
                passwordResetExpires: {
                    [Op.gt]: Date.now()
                }
            }
        });

        if (!user) {
            return res.status(400).json({
                success: false,
                error: 'Invalid or expired reset token'
            });
        }

        // Update password
        user.password = password;
        user.passwordResetToken = null;
        user.passwordResetExpires = null;

        await user.save();

        res.status(200).json({
            success: true,
            message: 'Password reset successful'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
};

// Export user data (GDPR)
const exportUserData = async (req, res) => {
    try {
        const user = await User.findByPk(req.user.id, {
            attributes: {
                exclude: ['password', 'refreshToken', 'passwordResetToken']
            }
        });

        if (!user) {
            return res.status(404).json({
                success: false,
                error: 'User not found'
            });
        }

        // In a real application, you might want to include related data like comments, articles, etc.
        const userData = {
            user: user.toJSON(),
            exportDate: new Date().toISOString()
        };

        res.status(200).json({
            success: true,
            data: userData
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
};

module.exports = {
    getProfile,
    updateProfile,
    getUserById,
    forgotPassword,
    resetPassword,
    exportUserData
};