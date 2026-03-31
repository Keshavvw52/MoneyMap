# 💰 MoneyMap – Personal Finance Tracker

MoneyMap is a full-stack MERN application that helps users track their income and expenses efficiently. It provides a clean dashboard, transaction management, and real-time financial insights.

---

## 🚀 Features

* 🔐 User Authentication (Login/Register)
* 💰 Add, Edit, Delete Transactions
* 📊 Dashboard with:

  * Total Balance
  * Total Income
  * Total Expense
* 📅 Filter Transactions by Date & Type
* 📈 Analytics View (Charts)
* 🧑 Avatar Selection for Users
* 🌙 Modern UI (Glassmorphism + Dark Theme)

---

## 🛠️ Tech Stack

### Frontend

* React.js
* Bootstrap
* Axios
* React Router

### Backend

* Node.js
* Express.js
* MongoDB (Atlas)
* Mongoose

---

## 📂 Project Structure

```
MoneyMap/
│
├── frontend/        # React App
├── backend/         # Express Server
└── README.md
```

---

## ⚙️ Setup Instructions

### 1️⃣ Clone Repository

```
git clone https://github.com/your-username/moneymap.git
cd moneymap
```

---

### 2️⃣ Backend Setup

```
cd backend
npm install
```

Create `.env` file:

```
PORT=5000
MONGO_URL=your_mongodb_connection_string
```

Run backend:

```
npm run dev
```

---

### 3️⃣ Frontend Setup

```
cd frontend
npm install
npm start
```

---

## 🌐 API Endpoints

### Auth

* POST `/api/auth/register`
* POST `/api/auth/login`

### Transactions

* POST `/api/v1/addTransaction`
* POST `/api/v1/getTransaction`
* PUT `/api/v1/updateTransaction/:id`
* POST `/api/v1/deleteTransaction/:id`

---

## 📸 Screenshots

(Add your screenshots here after deployment)

---

## 🚀 Deployment

* Frontend: Vercel
* Backend: Render
* Database: MongoDB Atlas

---

## 📌 Future Improvements

* JWT Authentication
* Export reports (PDF/Excel)
* Budget tracking
* Notifications

---

## 👨‍💻 Author

Keshav Sharma

---

## ⭐ If you like this project

Give it a ⭐ on GitHub!
