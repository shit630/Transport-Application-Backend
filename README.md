# 🚍 Ease My Transport - Backend

This is the backend service for "Ease My Transport," a simplified transport booking and payment management system. It's built with Node.js, Express, and MongoDB, and includes JWT authentication, role-based access control, input validation, and pagination.rrowing functionality with a clean UI and secure backend.

💻 **GitHub Repo:** [Ease My Transport](https://github.com/shit630/Transport-Application-Backend)

---

## 🚀 Features

### 👤 Users
- Customer → can create bookings & make payments  
- Transporter → can view assigned bookings & update booking status  

### 🚚 Bookings
- Create bookings  
- Role-based booking visibility  
- Status updates (pending → assigned → completed)  

### 💳 Payments
- Make payment for a booking  
- Check payment status  

---

## 🏗 Tech Stack

| Technology | Purpose |
|-----------|----------|
| Node.js | Runtime |
| Express.js | Backend framework |
| MongoDB + Mongoose | Database & ORM |
| dotenv | Environment variables |
| bcrypt | Password hashing |
| cookie-parser | Store token in Cookie
| jsonwebtoken | JWT authentication |

---

## ⚙️ Installation

Clone the repo:

```bash
git clone https://github.com/shit630/Transport-Application-Backend.git
cd Transport-Application-Backend
```````
### Install Dependency
```bash
npm install
`````
----

## 📂 Project Structure
```bash
Transport-Application-Backend/
│── index.js
│── .env
│── package.json
│── config/
│     └── db.js
│── models/
│     ├── user.model.js
│     ├── booking.model.js
│     └── payment.model.js
│── controllers/
│     ├── user.controller.js
│     ├── booking.controller.js
│     └── payment.controller.js
│── routes/
│     ├── user.routes.js
│     ├── booking.routes.js
│     └── payment.routes.js
│── middlewares/
│     ├── auth.middleware.js
│     └── rolebase.middleware.js
│── utils/
│     └── token.js
```
----

## ▶️ Usage
### Start Backend
```bash
npm run dev
```

## 🔧 Configuration
#### Backend .env
Create a .env file inside the Transport-Application-Backend folder:
```bash
PORT=8000
MONGO_URI=your_mongo_connection_string
JWT_SECRET=your_secret_key
````
-----

## 🧠 Database Relationships
| Entity                                   | Relationship | Type |
| ---------------------------------------- | ------------ | ---- |
| User (customer) → Bookings               | One-to-Many  | 1:N  |
| User (transporter) → Bookings (assigned) | One-to-Many  | 1:N  |
| Booking → Payment                        | One-to-One   | 1:1  |

---

## 🚏 API Endpoints
### 🌐 Base API URL
```
http://localhost:8000/api
```
### 1️⃣ Authentication
#### Register a Customer
``` bash
POST /auth/register

Sample Data
{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "role": "customer"
}
```
#### Register a Transporter
```bash
POST /auth/register

Sample Data
{
    "name": "Speedy Bus",
    "email": "speedy@example.com",
    "password": "password123",
    "role": "transporter"
}
```
#### Login a User
```bash
POST /auth/login

Sample Data
{
    "email": "john@example.com",
    "password": "password123"
}
```
#### Logout User
```bash
POST /auth/logout
```
-----
### 2️⃣ Users
#### Get details for a specific user. (Requires authentication)
```bash
GET /users/:id
```
-----

### 3️⃣ Bookings
#### Create a new booking. (Requires customer role).
```bash
POST /bookings

sample Data
{
    "pickupLocation": "123 City A",
    "dropLocation": "456 City B",
    "transporterId" : Gives valid transporterId, eg: "691622e5d7a358705b388f22"
}
```
------

#### Get all bookings
#### Customers see only their bookings.
#### Transporters see only bookings assigned to them.
#### Supports pagination: ?page=1&limit=5
```bash
GET /bookings?page=1&limit=5
```
----

#### Update a booking status. (Requires transporter role, can update the status).
note: Before complete the booking status payment must be paid by user. 
```bash
PATCH /bookings/:id

Sample Data
{
    "status" : "completed"
}
```
----

### 4️⃣ Payments
#### Update the payment record for the booking. (Only customer can pay own payment).
```bash
PATCH /payments/:bookingId

Sample Data
{
    "amount" : 2000
}
```
---
#### Get payment details for a specific booking. (Requires auth).
```bash
GET /payments/:bookingId
```

## 📜 License

This project is licensed under the MIT License – free to use and modify.

