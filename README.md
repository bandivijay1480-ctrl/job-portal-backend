#  Job Portal Application

A full-stack Job Portal web application developed using Java, Spring Boot, MySQL, HTML, CSS and JavaScript.

# Live Demo

**Frontend:** https://vijayjobportal.netlify.app/

# Technologies Used

# Backend
- Java
- Spring Boot
- Spring Data JPA
- Hibernate
- REST APIs

# Frontend
- HTML5
- CSS3
- JavaScript

# Database
- MySQL

# Tools
- Eclipse / Spring Tool Suite
- Postman
- Git and GitHub

# Features

- Display available job listings.
- Retrieve job details from the backend API.
- Display job information such as title, company, salary and skills.
- Interactive frontend using JavaScript.
- Backend and frontend integration using REST APIs.

# Project Architecture

Frontend (HTML, CSS, JavaScript)
        |
        | HTTP Requests
        |
Spring Boot REST API
        |
Controller Layer
        |
Service Layer
        |
Repository Layer
        |
MySQL Database

# API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /jobs | Retrieve all jobs |

# Deployment

- Frontend: Netlify
- Backend: Render
- Database: MySQL

# Author

**Bandi Vijay**

Java Full Stack Developer

GitHub: https://github.com/bandivijay1480-ctrl


## 📸 Application Screenshots

### Job Portal Homepage

![Job Portal Homepage](screenshots/homepage.png)


## ⚙️ Backend Architecture

The application follows a layered architecture:

- **Controller Layer:** Handles incoming HTTP requests.
- **Service Layer:** Implements business logic.
- **Repository Layer:** Communicates with the database.
- **Entity Layer:** Represents database tables using JPA.

## 🔌 Backend API

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/jobs` | Retrieve all available jobs |

## 🗄️ Database

MySQL is used to store job-related information.

Job entity fields:
- ID
- Title
- Description
- Company
- Salary
- Skills

## 🔄 Application Workflow

1. User opens the Job Portal website.
2. JavaScript requests job information from the Spring Boot backend.
3. Backend retrieves job information from MySQL.
4. REST API returns JSON data.
5. JavaScript displays job cards on the website.


