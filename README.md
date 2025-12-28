# Chat Sphere Pro

Chat Sphere Pro is a modern, full-stack real-time chat application built with the MERN stack (MongoDB, Express, React, Node.js). It features real-time messaging, user authentication, and a responsive UI.

## 🚀 Tech Stack

-   **Frontend**: React, Vite, TailwindCSS
-   **Backend**: Node.js, Express, Socket.io
-   **Database**: MongoDB
-   **Authentication**: JWT (Json Web Tokens)
-   **DevOps**: Docker, Docker Compose

---

## 🛠️ Prerequisites

Before you begin, ensure you have the following installed:

-   [Node.js](https://nodejs.org/) (v18 or higher) - *For manual setup*
-   [MongoDB](https://www.mongodb.com/try/download/community) - *For manual setup*
-   [Docker & Docker Compose](https://www.docker.com/products/docker-desktop/) - *For Docker setup*

---

## ⚙️ Environment Configuration

Regardless of the method you choose, you need to configure the environment variables.

1.  Navigate to the `server` directory.
2.  Copy the example environment file.
    ```bash
    cp server/.env.example server/.env
    ```
3.  (Optional) Edit `server/.env` if you need to change ports or secrets.

---

## 🐳 Option 1: Run with Docker (Recommended)

The easiest way to get the application running is using Docker. It handles the database, server, and client setup for you.

### Steps

1.  **Start the Application**
    From the project root directory, run:
    ```bash
    docker-compose up --build
    ```
    *This may take a few minutes the first time as it downloads images and builds containers.*

2.  **Access the App**
    -   **Frontend**: [http://localhost:5173](http://localhost:5173)
    -   **Backend API**: [http://localhost:5000](http://localhost:5000)

3.  **Stop the App**
    Press `Ctrl+C` in the terminal, or run:
    ```bash
    docker-compose down
    ```
    *To reset the database, add the `-v` flag: `docker-compose down -v`*

---

## 💻 Option 2: Run Manually (Local Development)

If you prefer to run services individually or want to develop without Docker.

### 1. Database Setup
Ensure your local MongoDB instance is running.
-   **Windows**: Start the MongoDB service via Services management or run `mongod`.
-   **Mac/Linux**: `brew services start mongodb-community`

### 2. Install Dependencies
Install dependencies for both the server and client from the root directory:
```bash
npm install
```

### 3. Start the Server
1.  Open a terminal.
2.  Run the server in development mode:
    ```bash
    npm run dev:server
    ```
    *Server should be running at `http://localhost:5000` and connected to MongoDB.*

### 4. Start the Client
1.  Open a **new** terminal.
2.  Run the client in development mode:
    ```bash
    npm run dev:client
    ```
    *Client should be running at `http://localhost:5173`.*

---

## 📂 Project Structure

```
chat-sphere-pro/
├── client/                 # React Frontend
│   ├── src/
│   ├── Dockerfile
│   └── package.json
├── server/                 # Node/Express Backend
│   ├── src/
│   ├── .env
│   ├── Dockerfile
│   └── package.json
├── docker-compose.yml      # Orchestration for Client + Server + Mongo
├── package.json            # Root package.json (Workspaces)
└── README.md
```
