# 🐍 Snake Web App

A full-stack Snake Game application built with:

1- Frontend: React

2- Backend: Node.js + Express

3- Database: MySQL

4- Deployment: Docker & Docker Compose

## 📌 Features

- 🎮 Play the classic Snake game in your browser

- 📊 Store and retrieve high scores from the database

- 🐳 Fully containerized setup with Docker Compose

- 🔄 Easy local development and deployment


---

## 📂 Project Structure

snake-web-app/
│
├── backend/                 # Backend (Node.js + Express)
│   ├── package.json
│   ├── server.js
│   ├── db.js
│   └── routes/
│
├── frontend/                # Frontend (React)
│   ├── package.json
│   ├── public/
│   └── src/
│
├── docker-compose.yml       # Docker Compose configuration
└── README.md                # Project documentation

---

## ⚙️ Requirements
1. **Docker installed**

2. **Docker Compose installed**

## 🚀 Run

1. **Start the application**
```bash
docker compose up -d --build .
```

2. **Access the app in your browser**

```
GET http://<your-public-ip>:8080
```

## 🗄️ MySQL Database
1. **Host: db**
2. **Port: 3306**
3. **Database: snake_game**
4. **Username: root**
5. **Password: pass_pwd**

## 🛠️ Development Notes
1. **The backend automatically connects to MySQL using credentials in docker-compose.yml**
2. **You can modify the game logic in the frontend/src directory**
3. **High scores are saved in the database via backend API calls**

## 🧑‍💻 Author:
**Developed by Mohamed with Docker 🐳 .**