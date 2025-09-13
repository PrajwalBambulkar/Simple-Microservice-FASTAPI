# 🛒 Simple Microservices with FastAPI and React

This project is a **simple microservice application** built with:
- **Backend:** FastAPI + Redis (for product storage)
- **Frontend:** React (product listing UI)
- **Database:** Redis (via redis-om)

---

## 🚀 Getting Started

### 1️⃣ Clone the repository
```bash
git clone https://github.com/PrajwalBambulkar/Simple-Microservice-FASTAPI.git
cd Simple-Microservice-FASTAPI
```
### 2️⃣ Create a Docker Network
- All containers (frontend, backend, redis) should communicate inside one network.
```bash
docker network create micro-net
```

### 3️⃣ Start Redis Container
```bash
docker run -d \
  --name redis-container \
  --network micro-net \
  -p 6379:6379 \
  redis:latest
```
### 4️⃣ Build and Run Backend (FastAPI)
- cd Backend
- docker build -t fast-backend .
```bash  
  docker run -d \
  --name backend-container \
  --network micro-net \
  -p 8000:8000 \
  -e REDIS_HOST=redis-container \
  fast-backend
```
### 5️⃣ Build and Run Frontend (React)
- cd Frontend
- docker build -t fast-frontend .
```bash
docker run -d \
  --name frontend-container \
  --network micro-net \
  -p 3000:3000 \
  fast-frontend
```
##### Access ec2 ip

<img width="1912" height="1068" alt="image" src="https://github.com/user-attachments/assets/972b958c-a2a1-4884-abb9-7e98de9d0f58" />
