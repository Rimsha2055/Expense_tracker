 Expense Tracker
Expense Tracker is a full-stack web application designed to help users record, manage, and analyze their daily expenses. The system provides an easy way to track spending, categorize expenses, and maintain better financial control.
## Project Overview
This project allows users to securely log in, add their expenses, and view spending details in an organized manner. It is built to understand real-world CRUD operations, authentication, and frontend-backend integration.

 Features
- User authentication (Signup / Login)
- Add, update, and delete expenses
- Expense categorization
- View total and category-wise spending
- Responsive and user-friendly UI
- Secure API handling

 Tech Stack
Frontend
- React
- HTML, CSS, JavaScript

Backend
- Node.js
- Express.js

Database
- PostgreSQL
- Sequelize ORM

 Folder Structure
 Expense_tracker/
│
├── frontend/  React frontend
├── backend/  Node.js & Express backend
├── .env  Environment variables
└── README.md


Installation & Setup
1. Clone the repository
   git clone https://github.com/Rimsha2055/Expense_tracker.git
   cd Expense_tracker
   npm install
create env
PORT=5000
DATABASE_URL=your_postgresql_connection
JWT_SECRET=your_secret_key
npm start

Usage

Register a new account or log in

Add daily expenses with categories

View expense records

Update or delete expenses as needed

Security & Middleware

JWT-based authentication

Helmet for basic security headers

CORS for controlled API access

Morgan for request logging

Learning Objectives

Full-stack application development

REST API design

Database relationships using Sequelize

Authentication and authorization

Clean project structure and code flow

Future Improvements

Monthly and yearly expense reports

Graphical charts and analytics

Budget limit alerts

Export expense data

Author

Rimsha Noor

License

This project is for internship purposes.
