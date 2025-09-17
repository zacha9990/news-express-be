// src/services/emailService.js
const sgMail = require('@sendgrid/mail');
const mailgun = require('mailgun-js');
const nodemailer = require('nodemailer');
const emailConfig = require('../config/email');

// Initialize email service based on configuration
let emailClient;
if (emailConfig.service === 'ethereal') {
  // Create Ethereal test account
  const createTestAccount = async () => {
    const account = await nodemailer.createTestAccount();
    console.log('Ethereal credentials:');
    console.log('URL:', nodemailer.getTestMessageUrl(account));
    console.log('User:', account.user);
    console.log('Pass:', account.pass);
    
    return nodemailer.createTransport({
      host: account.smtp.host,
      port: account.smtp.port,
      secure: account.smtp.secure,
      auth: {
        user: account.user,
        pass: account.pass
      }
    });
  };
  
  emailClient = {
    send: async (data) => {
      const transporter = await createTestAccount();
      const info = await transporter.sendMail(data);
      console.log('Preview URL:', nodemailer.getTestMessageUrl(info));
      return info;
    }
  };
} 
else if (emailConfig.service === 'sendgrid') {
  sgMail.setApiKey(emailConfig.sendgrid.apiKey);
  emailClient = {
    send: async (data) => {
      await sgMail.send(data);
    }
  };
} 
else if (emailConfig.service === 'mailgun') {
  const mg = mailgun({ apiKey: emailConfig.mailgun.apiKey, domain: emailConfig.mailgun.domain });
  emailClient = {
    send: async (data) => {
      await mg.messages().send(data);
    }
  };
} else {
  throw new Error('Unsupported email service');
}

const sendPasswordResetEmail = async (user, resetToken) => {
  const resetUrl = `${process.env.FRONTEND_URL}/reset-password?token=${resetToken}`;
  
  const mailData = {
    to: user.email,
    from: emailConfig.from,
    subject: 'Password Reset Request',
    text: `You are receiving this email because you (or someone else) has requested a password reset for your account.\n\n
           Please click on the following link to reset your password:\n\n
           ${resetUrl}\n\n
           If you did not request this, please ignore this email and your password will remain unchanged.`,
    html: `<p>You are receiving this email because you (or someone else) has requested a password reset for your account.</p>
           <p>Please click on the following link to reset your password:</p>
           <p><a href="${resetUrl}">${resetUrl}</a></p>
           <p>If you did not request this, please ignore this email and your password will remain unchanged.</p>`
  };

  try {
    await emailClient.send(mailData);
    return true;
  } catch (error) {
    console.error('Error sending password reset email:', error);
    return false;
  }
};

module.exports = {
  sendPasswordResetEmail
};