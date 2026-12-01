# 🚀 My First Node.js Application

A beginner-friendly web application built using **Node.js and Express.js**. This project demonstrates the basics of creating a web server, handling HTTP requests, building REST APIs, and returning JSON responses.

## 📌 Project Overview

This application provides multiple routes to display information about a college, student, profile, and subject. It also includes an addition API and a dynamic greeting API.

## ✨ Features

- Welcome page
- About application endpoint
- College information API
- Profile information API
- Subject information API
- Student information API
- Addition API using query parameters
- Dynamic greeting API using route parameters
- JSON response handling

## 🛠️ Technologies Used

- Node.js
- Express.js
- JavaScript
- REST API
- JSON

## 📂 Project Structure

```text
MyFirstNodeApp/
│
├── server.js
├── package.json
├── package-lock.json
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the project folder

```bash
cd MyFirstNodeApp
```

### 3. Install dependencies

```bash
npm install
```

If Express is not installed, run:

```bash
npm install express
```

### 4. Start the server

```bash
node server.js
```

The server will run at:

```text
http://localhost:3001
```

## 🌐 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Welcome message |
| GET | `/about` | Application information |
| GET | `/college` | College details |
| GET | `/profile` | Profile information |
| GET | `/subject` | Subject details |
| GET | `/student` | Student information |
| GET | `/add?a=10&b=20` | Add two numbers |
| GET | `/hello/Jasmine` | Dynamic greeting |

## 🧪 API Testing Examples

### Home

```text
http://localhost:3001/
```

### College Information

```text
http://localhost:3001/college
```

### Student Information

```text
http://localhost:3001/student
```

### Addition API

```text
http://localhost:3001/add?a=10&b=20
```

Example response:

```json
{
  "number1": 10,
  "number2": 20,
  "result": 30
}
```

### Greeting API

```text
http://localhost:3001/hello/Jasmine
```

Example response:

```text
Hello Jasmine! Welcome to Node.js.
```

## 📚 Learning Outcomes

- Understanding Node.js and Express.js
- Creating an Express server
- Defining GET routes
- Handling route parameters
- Using query parameters
- Returning JSON responses
- Building basic REST APIs

## 🔮 Future Enhancements

- Add POST, PUT, and DELETE routes
- Connect the application to a database
- Add input validation
- Create a frontend using React.js
- Deploy the application online

## 👩‍💻 Developer

**Jasmine V**  
B.E. CSE (AI & ML) Student

---

⭐ This project is part of my Node.js learning journey.
