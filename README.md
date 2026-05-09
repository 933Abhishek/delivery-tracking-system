# 🚚 Delivery Tracking System

A full-stack Delivery Tracking System built using Node.js, Express.js, MySQL, HTML, CSS, and JavaScript.

This project allows users to create deliveries, track orders, update delivery status, and view live Google Maps locations.

---

# ✨ Features

## 👤 User Features
- Create Delivery Orders
- Search Deliveries
- Track Orders by Order ID
- Live Delivery Location Tracking
- Google Maps Integration
- Professional Dark UI

## 🛠 Admin Features
- View All Orders
- Update Delivery Status
- Manage Deliveries
- Total Orders Dashboard

## 🚚 Delivery Boy Features
- View Assigned Deliveries
- Mark Orders as Delivered
- Live Route Tracking

---

# 📌 Delivery Status

- Order Placed
- Picked Up
- Out for Delivery
- Delivered

---

# 🧰 Technologies Used

## Frontend
- HTML
- CSS
- JavaScript

## Backend
- Node.js
- Express.js

## Database
- MySQL

## APIs & Tools
- Google Maps Embed API
- VS Code
- Live Server
- MySQL Workbench

---

# 📂 Project Structure

```bash
Delivery-Tracking-System/
│
├── backend/
│   ├── server.js
│   ├── .env
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   ├── admin.html
│   ├── admin.js
│   ├── deliveryboy.html
│   ├── deliveryboy.js
│
├── package.json
├── README.md

# ⚙️ Installation

## 1️⃣ Clone Repository

```bash
git clone YOUR_GITHUB_REPO_LINK

2️⃣ Open Project

cd delivery-tracking-system

3️⃣ Install Dependencies

npm install

4️⃣ Setup MySQL Database

CREATE DATABASE delivery_system;

USE delivery_system;

CREATE TABLE deliveries (
    id INT AUTO_INCREMENT PRIMARY KEY,
    customerName VARCHAR(100),
    product VARCHAR(100),
    address TEXT,
    status VARCHAR(50) DEFAULT 'Order Placed',
    orderId VARCHAR(50)
);

5️⃣ Configure Environment Variables
 
 create:
backend/.env

Add:
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=YOUR_PASSWORD
DB_NAME=delivery_system
PORT=5000

6️⃣ Start Backend Server

cd backend
npx nodemon server.js

7️⃣ Run Frontend

frontend/index.html

👨‍💻 Author

Abhishek Prasad