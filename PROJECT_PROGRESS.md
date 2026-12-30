# Zoom Clone – Project Progress

## 1. Project Overview

**Project Name:** Zoom Clone

**Objective:** Build a video conferencing application independently to develop practical MERN Stack skills and prepare for software development internships.

The goal is to understand real-world development workflows rather than simply copying tutorial code.

---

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

---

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
├── .gitignore
└── PROJECT_PROGRESS.md
```

---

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
- [x] Centralized user authentication routes using Express Router.

### MongoDB and Mongoose
- [x] Created MongoDB Atlas cluster.
- [x] Installed and configured Mongoose.
- [x] Connected MongoDB Atlas with backend.
- [x] Created database connection function.
- [x] Configured backend startup after successful database connection.
- [x] Created User Schema.
- [x] Created User Model.
- [x] Understood Schema properties: required, unique and trim.

### Backend Authentication

#### Bcrypt Integration
- [x] Installed and configured bcrypt.
- [x] Understood password hashing.
- [x] Understood salt rounds.
- [x] Tested password hashing.
- [x] Tested password comparison using bcrypt.compare().
- [x] Understood why asynchronous bcrypt methods are preferred.

#### User Registration API
- [x] Created asynchronous registerUser controller.
- [x] Implemented request validation.
- [x] Implemented email normalization.
- [x] Checked existing email and username using User.findOne().
- [x] Implemented password hashing using bcrypt.hash().
- [x] Created user documents using User.create().
- [x] Handled duplicate email and username errors.
- [x] Handled MongoDB duplicate-key error (11000).
- [x] Tested registration API using Thunder Client.

#### User Login API
- [x] Created asynchronous loginUser controller.
- [x] Implemented login input validation.
- [x] Implemented email normalization.
- [x] Found registered users using User.findOne().
- [x] Verified passwords using bcrypt.compare().
- [x] Implemented generic invalid credentials response.
- [x] Returned selected user information without exposing password hashes.
- [x] Used appropriate HTTP status codes.
- [x] Tested login API using Thunder Client.

### Git and GitHub Workflow
- [x] Installed and configured Git.
- [x] Configured Git username and email.
- [x] Created root-level .gitignore.
- [x] Verified environment files and node_modules are ignored.
- [x] Initialized Git repository.
- [x] Created initial commit.
- [x] Created GitHub repository.
- [x] Connected local repository with GitHub remote.
- [x] Pushed initial project to GitHub.
- [x] Created feature branch: feature/user-authentication.
- [x] Practiced branch switching.
- [x] Created authentication feature commit.
- [x] Pushed feature branch to GitHub.
- [x] Created Pull Request #1.
- [x] Reviewed changed files in GitHub.
- [x] Merged Pull Request #1 into main.
- [x] Synchronized local main branch with origin/main.

---

## 5. Pending Tasks

### Backend Authentication

#### JWT Authentication
- [ ] Understand JWT architecture.
- [ ] Understand JWT structure: Header, Payload and Signature.
- [ ] Understand token signing and verification.
- [ ] Research JWT expiration and security considerations.
- [ ] Install and configure JWT library.
- [ ] Generate JWT after successful login.
- [ ] Return token through an appropriate authentication mechanism.
- [ ] Create authentication middleware.
- [ ] Verify JWT in protected routes.
- [ ] Protect user profile route.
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
- [ ] Implement automated testing.
- [ ] Improve error handling and security.
- [ ] Optimize application performance.
- [ ] Deploy frontend and backend.
- [ ] Configure production environment variables.

---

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
- Passwords are not trimmed before hashing or comparison.
- Email addresses are normalized before database lookup and storage.
- MongoDB unique indexes provide database-level duplicate protection.
- Frontend must communicate with the backend through APIs.
- Git repository is maintained at the project root.
- Feature branches are used for independent development.
- GitHub Pull Requests are used to review and merge feature changes.

---

## 7. Current Development Status

**Current Stage:** Backend Authentication

**Last Completed Feature:** User Registration and Login APIs.

**Current Task:** JWT Authentication.

**Next Goal:** Understand JWT and implement token-based authentication.

**Current Backend Status:**
- Express server running successfully.
- MongoDB Atlas connection working.
- User Schema and Model created.
- Registration API implemented and tested.
- Login API implemented and tested.
- Bcrypt integration completed.
- User routes organized using Express Router.
- GitHub authentication feature PR merged into main.
- Local main branch synchronized with origin/main.
- JWT authentication not implemented yet.

**Current Git Status:**
- Main branch: Up to date with origin/main.
- Feature branch: feature/user-authentication.
- Latest merged feature commit: feat(auth): implement user login and organize auth routes.
- Working tree: Clean.

---

## 8. Development Rules

- Implement features independently.
- Understand concepts before writing code.
- Read official documentation before implementing new technologies.
- Test APIs using Postman or Thunder Client.
- Maintain clean and modular code.
- Avoid copying complete tutorial implementations.
- Understand errors before applying fixes.
- Follow security best practices.
- Use Git branches for feature development.
- Review changes before committing.
- Write meaningful commit messages.
- Update PROJECT_PROGRESS.md after major milestones.