require('dotenv').config();

module.exports = {
  service: process.env.EMAIL_SERVICE || 'ethereal', // Default to ethereal
  from: process.env.EMAIL_FROM || 'noreply@example.com',
  sendgrid: {
    apiKey: process.env.SENDGRID_API_KEY
  },
  mailgun: {
    apiKey: process.env.MAILGUN_API_KEY,
    domain: process.env.MAILGUN_DOMAIN
  },
  // Add ethereal configuration
  ethereal: {
    user: process.env.ETHEREAL_USER,
    pass: process.env.ETHEREAL_PASS
  }
};