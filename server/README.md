# Todo App Backend

## Prerequisites

- Node.js (v18 or higher recommended)
- npm
- MongoDB (can be run with Docker using the provided `docker-compose.yml`)

## Installation

1. Navigate to the `server` directory:
   ```bash
   cd server
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## Environment Variables

(Optional) Create a `.env` file in the `server` directory to customize configuration:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/todo-app
```

If no `.env` file is provided, the server will use the defaults:
- `PORT`: 5000
- `MONGO_URI`: mongodb://localhost:27017/todo-app

## Running MongoDB with Docker

Use the provided `docker-compose.yml` to start a MongoDB instance with persistent storage.

1. Install Docker and Docker Compose.
2. From the `server` directory, run:

   ```bash
   docker compose up -d
   ```

   The `mongo` service will listen on `localhost:27017`, and its data will persist in the `mongo-data` volume.

3. To stop the container, run:
   ```bash
   docker compose down
   ```
   
   Add `--volumes` if you want to remove the persisted data:
   ```bash
   docker compose down --volumes
   ```

**Note:** If you're running MongoDB locally (not with Docker), ensure it's running on `localhost:27017` before starting the server.

## Running the Server

### Development Mode

Start the server in development mode with hot-reload:

```bash
npm run dev
```

The server will start on `http://localhost:5000` (or the port specified in your `.env` file).

### Production Mode

1. Build the TypeScript code:
   ```bash
   npm run build
   ```

2. Start the production server:
   ```bash
   npm start
   ```

## Available Scripts

- `npm run dev` – Start the server in development mode with nodemon (auto-reload on changes)
- `npm run build` – Compile TypeScript to JavaScript in the `dist` directory
- `npm start` – Run the compiled production server from the `dist` directory

## API Endpoints

The server exposes the following endpoints:

- `GET /health` – Health check endpoint
- `GET /api/todos` – Get all todos
- `POST /api/todos` – Create a new todo
- `PUT /api/todos/:id` – Update a todo
- `PATCH /api/todos/:id/done` – Toggle todo completion status
- `DELETE /api/todos/:id` – Delete a todo