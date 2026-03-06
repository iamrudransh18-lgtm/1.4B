
Concurrent Ticket Booking System

Requirements
Node.js 18+
Redis Server

Install:

npm install

Start Redis server first

Then run:

node server.js

API:

POST
http://localhost:3000/api/book

Response:

{
  "success": true,
  "bookingId": 123456789,
  "remaining": 99
}
