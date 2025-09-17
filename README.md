

# Backend API - User Authentication & Management System

[![Node.js Version](https://img.shields.io/badge/node-%3E%3D14.0.0-brightgreen.svg)](https://nodejs.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

A secure and scalable backend API built with Node.js and Express.js, implementing JWT-based authentication and comprehensive user management features.

## Table of Contents
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Environment Variables](#environment-variables)
- [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
- [Database Setup](#database-setup)
- [Testing](#testing)
- [Project Structure](#project-structure)
- [Contributing](#contributing)
- [License](#license)

## Features

### Phase 1: Authentication & Security Foundation
- **User Authentication**: Secure registration, login, and logout functionality
- **JWT Implementation**: Access and refresh token system with automatic token rotation
- **Password Security**: Bcrypt hashing for password protection
- **Rate Limiting**: Protection against brute force attacks
- **Input Validation**: Comprehensive request validation using Joi
- **CORS Configuration**: Secure cross-origin resource sharing
- **Security Headers**: Helmet implementation for enhanced security
- **Centralized Error Handling**: Consistent error response format

### Phase 2: User Management System
- **Profile Management**: View and update user profiles with avatar upload
- **Password Reset Flow**: Complete password recovery system with email notifications
- **User Data Export**: GDPR-compliant user data export functionality
- **File Upload Handling**: Secure avatar upload with validation and storage management
- **Email Service Integration**: Ethereal email service for development testing
- **Database Migration**: Schema versioning with Sequelize CLI

## Technology Stack

- **Runtime**: Node.js (v14+)
- **Framework**: Express.js
- **Database**: MySQL / PostgreSQL / SQLite
- **ORM**: Sequelize
- **Authentication**: JWT (JSON Web Tokens)
- **Security**: Helmet, CORS, bcrypt
- **Validation**: Joi
- **File Upload**: Multer
- **Email**: Nodemailer with Ethereal
- **Testing**: (To be implemented in future phases)

## Prerequisites

- Node.js (v14 or higher)
- MySQL / PostgreSQL / SQLite database
- npm or yarn package manager

## Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/your-repository.git
   cd your-repository
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   Then configure your environment variables in the `.env` file (see [Environment Variables](#environment-variables)).

4. **Set up the database**
   - Create a new database
   - Run migrations (see [Database Setup](#database-setup))

## Environment Variables

Create a `.env` file in the project root with the following variables:

```env
# Database
DB_HOST=localhost
DB_PORT=3306
DB_USER=your_db_user
DB_PASSWORD=your_db_password
DB_NAME=your_db_name

# JWT
JWT_SECRET=your_jwt_secret_key
JWT_REFRESH_SECRET=your_refresh_secret_key
JWT_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d

# Server
PORT=3000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000

# Email Service
EMAIL_SERVICE=ethereal
EMAIL_FROM=noreply@example.com
```

## Running the Application

### Development Mode
```bash
npm run dev
```
This will start the server with nodemon for auto-restart during development.

### Production Mode
```bash
npm start
```

### Database Migrations
```bash
npx sequelize-cli db:migrate
```

### Create Uploads Directory
```bash
mkdir -p uploads/avatars
```

## API Documentation

The API provides the following endpoints:

### Authentication Endpoints
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - User login
- `POST /api/auth/refresh` - Refresh access token
- `POST /api/auth/logout` - User logout

### User Management Endpoints
- `GET /api/users/profile` - Get current user profile
- `PUT /api/users/profile` - Update user profile (including avatar upload)
- `GET /api/users/:id` - Get user by ID
- `POST /api/users/forgot-password` - Request password reset
- `POST /api/users/reset-password` - Reset password with token
- `GET /api/users/export/data` - Export user data

For detailed API documentation including request/response examples, see our [API Documentation](docs/API.md).

## Database Setup

### Using Sequelize CLI

1. **Install Sequelize CLI globally** (if not already installed):
   ```bash
   npm install -g sequelize-cli
   ```

2. **Create the `.sequelizerc` file** in the project root:
   ```javascript
   const path = require('path');
   
   module.exports = {
     'config': path.resolve('src', 'config', 'database.js'),
     'models-path': path.resolve('src', 'models'),
     'seeders-path': path.resolve('src', 'seeders'),
     'migrations-path': path.resolve('src', 'migrations')
   };
   ```

3. **Run migrations**:
   ```bash
   npx sequelize-cli db:migrate
   ```

### Manual Database Setup

If you prefer to set up the database manually:

1. Create a new database in your DBMS
2. The application will automatically create tables when first run (if using sync)
3. For production, always use migrations

## Testing

Currently, automated tests are not implemented but are planned for future phases. You can test the API manually using:

- **cURL commands** (see examples in our [Documentation](docs/API.md))
- **Postman** or **Insomnia**
- **Frontend application** (when available)

Example cURL command to test registration:
```bash
curl -X POST http://localhost:3000/api/auth/register \
-H "Content-Type: application/json" \
-d '{"username":"testuser","email":"test@example.com","password":"password123"}'
```

## Project Structure

```
project-root/
├── src/
│   ├── config/           # Configuration files
│   ├── controllers/      # Route handlers
│   ├── middleware/       # Custom middleware
│   ├── models/           # Database models
│   ├── routes/           # API routes
│   ├── services/         # Business logic
│   ├── utils/            # Utility functions
│   └── app.js            # Express app setup
├── uploads/              # File uploads directory
├── .env                  # Environment variables
├── .sequelizerc          # Sequelize CLI config
├── package.json          # Project dependencies
└── server.js             # Application entry point
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines
- Follow the existing code style
- Write clean, commented code
- Update documentation as needed
- Ensure all tests pass (when implemented)

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## Roadmap

### Phase 3: Content Management (Planned)
- Article CRUD operations
- Comment system
- Content moderation
- Search functionality

### Phase 4: Advanced Features (Future)
- Role-based access control
- Notification system
- Analytics dashboard
- Performance optimization

---

**Note**: This is the current state of the project covering Phase 1 and Phase 2. Additional features will be implemented in future phases.