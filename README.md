# Job Portal Server

This is the backend server for the Job Portal application. It provides RESTful APIs for managing job postings, applications, and user authentication. The server is built with Node.js, Express, and MongoDB.

## Features

- User authentication and authorization
- CRUD operations for job postings
- Job application management
- Secure API endpoints
- MongoDB database integration

## Technologies Used

- Node.js
- Express.js
- MongoDB & Mongoose
- JWT for authentication
- dotenv for environment variable management

## Project Structure

```
Job-Portal-Server/
├── controllers/         # Route handler logic
│   └── jobsController.js
├── db/                 # Database connection
│   └── connectDB.js
├── models/             # Mongoose models
│   └── jobsModal.js
├── routes/             # API route definitions
│   └── jobsRoute.js
├── server.js           # Entry point of the server
├── package.json        # Project metadata and dependencies
└── README.md           # Project documentation
```

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB instance (local or cloud)

### Installation
1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd Job-Portal-Server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the root directory and add the following:
   ```env
   MONGO_URL=<your-mongodb-connection-string>
   JWT_SECRET=<your-jwt-secret>
   PORT=5000
   ```
4. Start the server:
   ```bash
   npm start
   ```

The server will run on `http://localhost:5000` by default.

## API Endpoints

- `POST /jobs` - Create a new job posting
- `GET /jobs` - Get all job postings
- `GET /jobs/:id` - Get job details by ID
- `PUT /jobs/:id` - Update a job posting
- `DELETE /jobs/:id` - Delete a job posting
- `POST /jobs/:id/apply` - Apply for a job
- `GET /applications` - Get all applications for a user

> **Note:** Some endpoints require authentication via JWT.

## Contributing

Contributions are welcome! Please fork the repository and submit a pull request for any improvements or bug fixes.

## License

This project is licensed under the MIT License.
