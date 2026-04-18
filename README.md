# Notification System - Design Pattern Implementation

## 📌 Project Description

This project is a Notification System developed using Node.js and Express.  
It allows users to send notifications through different channels such as Email and SMS.

The system demonstrates the implementation of Design Patterns to make the code flexible, reusable, and scalable.

---

## 🌐 Live Demo

You can access the deployed application here:

https://notification-system-bbvx.onrender.com

---

## 🧠 Design Patterns Used

### 1️⃣ Factory Pattern

The Factory Pattern is used to create different types of notifications.

File:
notificationFactory.js

Purpose:
It creates notification objects such as:

- Email Notification
- SMS Notification

Instead of creating objects manually, the factory decides which notification to create.

---

### 2️⃣ Strategy Pattern

The Strategy Pattern is used to send notifications using different methods.

Files:
emailStrategy.js  
smsStrategy.js  

Purpose:
Each strategy defines how the notification is sent.

This allows switching sending methods without changing the main code.

---

## ⚙️ Technologies Used

- Node.js
- Express.js
- HTML
- CSS
- JavaScript
- Render (Deployment)
- GitHub (Version Control)

---

## ▶️ How to Run Locally

1. Clone the repository

git clone https://github.com/YOUR-USERNAME/notification-system.git

2. Install dependencies

npm install

3. Start the server

npm start

4. Open browser

http://localhost:3000

---

## 📂 Project Structure

notification-system/
│
├── app.js
├── notificationFactory.js
├── emailStrategy.js
├── smsStrategy.js
├── public/
│   ├── index.html
│   └── styles.css
├── package.json
└── README.md

---

## 👨‍💻 Author

Student: Emanuel De la Cerda  
Project: Design Pattern Implementation  