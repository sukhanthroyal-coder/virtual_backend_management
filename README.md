# Virtual Event Management Backend

This project implements a backend system for a virtual event management platform.

## Features

- User registration and login
- JWT authentication
- Password hashing with bcrypt
- Event CRUD operations
- Event registration
- In-memory data storage
- RESTful API endpoints

## Setup

Install dependencies:

npm install

Run server:

npm run dev

Server runs on:

http://localhost:3000

## API Endpoints

POST /register  
POST /login  
GET /events  
POST /events  
PUT /events/:id  
DELETE /events/:id  
POST /events/:id/register
