# How to Run Chat Sphere Pro with Docker

## Prerequisites
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) installed and running.

## Running the App

1.  **Build and Start Containers**
    Open your terminal in the project root (`a:\chat-sphere-pro`) and run:
    ```bash
    docker-compose up --build
    ```

    This command will:
    - Download the MongoDB image.
    - Build the Server image.
    - Build the Client image.
    - Start all three services connected via a private network.

2.  **Access the Application**
    - **Client**: [http://localhost:5173](http://localhost:5173)
    - **Server**: [http://localhost:5000](http://localhost:5000)
    - **MongoDB**: Running on `localhost:27017`

3.  **Stopping the App**
    Press `Ctrl+C` in the terminal, or run:
    ```bash
    docker-compose down
    ```
    To stop and remove volumes (reset database):
    ```bash
    docker-compose down -v
    ```

## Troubleshooting
- **Port Conflicts**: Ensure ports `5173`, `5000`, and `27017` are not being used by other applications on your host machine.
- **Database Persistence**: Data is stored in a Docker volume named `mongo_data`. It persists even if you restart containers.
