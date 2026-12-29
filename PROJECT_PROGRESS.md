# Zoom Clone – Project Progress

## 1. Project Overview

**Project Name:** Zoom Clone

**Objective:** Build a video conferencing application independently to develop practical MERN Stack skills and prepare for software development internships.

The goal is to understand real-world development workflows rather than simply copying tutorial code.

## 2. Technology Stack

### Frontend
- React.js
- Vite
- JavaScript
- Material UI
- Axios
- CSS

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- Socket.IO
- JWT Authentication
- bcrypt

### Real-Time Communication
- WebRTC
- Socket.IO

## 3. Project Structure

```text
PROJECT_01/
├── Backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── user.controller.js
│   ├── models/
│   │   └── user.model.js
│   ├── routes/
│   │   ├── user.routes.js
│   │   └── meeting.routes.js
│   ├── index.js
│   └── package.json
│
├── Frontend/
│   ├── src/
│   └── package.json
│
└── PROJECT_PROGRESS.md
```

## 4. Completed Tasks

### Project Setup
- [x] Created project root directory.
- [x] Created Backend and Frontend directories.
- [x] Initialized React application using Vite.
- [x] Initialized Node.js backend.
- [x] Installed Express.js and Mongoose.
- [x] Configured Nodemon.
- [x] Configured ES Modules.

### Express Fundamentals
- [x] Created Express server using index.js.
- [x] Implemented GET and POST requests.
- [x] Understood express.json() middleware.
- [x] Understood req.body, req.query and req.params.
- [x] Practiced custom middleware.
- [x] Understood app.use() and next().
- [x] Implemented route-specific middleware.
- [x] Tested middleware execution order.

### Backend Architecture
- [x] Organized routes using Express Router.
- [x] Understood MVC architecture.
- [x] Separated routes and controllers.
- [x] Created user routes.
- [x] Created meeting routes.
- [x] Implemented route-controller separation.

### MongoDB and Mongoose
- [x] Created MongoDB Atlas cluster.
- [x] Installed and configured Mongoose.
- [x] Connected MongoDB Atlas with backend.
- [x] Created database connection function.
- [x] Configured backend startup after successful database connection.
- [x] Created User Schema.
- [x] Created User Model.
- [x] Understood Schema properties: required, unique and trim.

### Registration API (Initial Implementation)
- [x] Imported User Model into user controller.
- [x] Created asynchronous registerUser controller.
- [x] Implemented basic request validation.
- [x] Implemented email existence checking using User.findOne().
- [x] Implemented basic error handling using try/catch.

**Note:** Registration API is not fully implemented yet. Password hashing and actual user document creation are pending.

## 5. Pending Tasks

### Backend Authentication
- [ ] Install and configure bcrypt.
- [ ] Understand password hashing and salt rounds.
- [ ] Implement password hashing.
- [ ] Complete User Registration API using User.create().
- [ ] Handle duplicate email and username errors.
- [ ] Implement User Login API.
- [ ] Implement password verification using bcrypt.compare().
- [ ] Understand and implement JWT authentication.
- [ ] Create authentication middleware.
- [ ] Implement protected routes.
- [ ] Implement user profile API.
- [ ] Implement logout and token handling.

### Frontend
- [ ] Build frontend authentication pages.
- [ ] Implement registration and login forms.
- [ ] Connect frontend with backend APIs using Axios.
- [ ] Implement authentication state management.
- [ ] Develop user dashboard.

### Meeting Features
- [ ] Implement meeting creation.
- [ ] Implement meeting joining.
- [ ] Implement meeting history.
- [ ] Implement meeting-related APIs.

### Real-Time Communication
- [ ] Implement Socket.IO communication.
- [ ] Understand WebRTC.
- [ ] Implement audio/video communication.
- [ ] Implement meeting room functionality.
- [ ] Handle participant connections and disconnections.

### Final Development
- [ ] Implement testing and debugging.
- [ ] Improve error handling and security.
- [ ] Optimize application performance.
- [ ] Deploy frontend and backend.
- [ ] Configure production environment variables.

## 6. Important Technical Decisions

- Backend uses ES Modules (`"type": "module"`).
- Backend entry point is index.js.
- Backend development server uses Nodemon.
- Frontend uses React + Vite.
- Backend and frontend run independently.
- Express Router is used for modular route management.
- Backend follows MVC architecture.
- Mongoose is used for MongoDB interaction.
- MongoDB Atlas is used as the cloud database.
- Database connection is established before starting the Express server.
- Environment variables are used for sensitive configuration.
- Passwords must be hashed before database storage.
- Frontend must communicate with the backend through APIs.

## 7. Current Development Status

**Current Stage:** Backend Authentication

**Last Completed Topic:** Mongoose User Schema and Model, initial Registration API validation.

**Current Task:** Bcrypt Integration

**Next Goal:** Complete secure User Registration API.

**Current Backend Status:**
- Express server running successfully.
- MongoDB Atlas connection working.
- User Schema and Model created.
- Registration controller partially implemented.

## 8. Development Rules

- Implement features independently.
- Understand concepts before writing code.
- Follow official documentation.
- Test APIs using Postman or Thunder Client.
- Maintain clean and modular code.
- Avoid copying complete tutorial implementations.
- Understand errors before applying fixes.
- Follow security best practices.
- Update PROJECT_PROGRESS.md after major milestones.