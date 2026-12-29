# BOOK NOOK - Library Application

## Project Description
BOOK NOOK is a simple full-stack library application.
Users can add books, view them and send a request to borrow a book.

## Technologies Used
- Frontend: HTML, CSS, JavaScript
- Backend: Node.js, Express.js
- Database: MongoDB with Mongoose

## Installation
1. Install Node.js and MongoDB.
2. Open a terminal in the backend folder and run: npm install
3. Copy .env.example to .env.

## Execution
1. Start the MongoDB service.
2. In the backend folder, run: npm start
3. Open frontend/index.html using VS Code Live Server.

## API Endpoints
- GET /api/books - Get all books
- POST /api/books - Add a book
- GET /api/requests - Get all requests
- POST /api/requests - Request a book
