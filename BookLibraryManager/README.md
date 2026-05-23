# BookShelf — Simple Library Manager

## Short Description
This is a simple mobile app for managing a personal book library. Users can log in, view books, check book details, add new books, edit books, and delete books.

---

## Domain and Main Entities

### Domain
Personal Book Library

### Main Entities

#### User
```json
{
  "id": "",
  "username": "",
  "password": ""
}
```

#### Category
```json
{
  "id": "",
  "name": ""
}
```

#### Book
```json
{
  "id": "",
  "title": "",
  "author": "",
  "isbn": "",
  "categoryId": "",
  "status": "",
  "description": "",
  "publishedYear": "",
  "createdAt": ""
}
```

---

## State Management

### Approach
React Context + useReducer (without external state management libraries)

### Why?
- Simple and built into React
- Easy to manage global state
- Good enough for small apps
- Helps manage users, books, and categories easily

---

## Backend Details

### Technology
- Node.js
- Express.js

The backend works as a simple REST API.

Data is stored in memory by default using:

```bash
backend/models/dataStore.js
```

The backend runs on port:

```bash
3001
```

### Main API Endpoints

#### Authentication
```http
POST /api/auth/login
```
Login using username and password.

```http
GET /api/auth/me
```
Get the current logged-in user.

---

#### Books
```http
GET /api/books
```
Get all books.

Supports:
```http
?search=
?categoryId=
?status=
```

```http
POST /api/books
```
Create a new book.

```http
GET /api/books/:id
```
Get a single book.

```http
PUT /api/books/:id
```
Update a book.

```http
DELETE /api/books/:id
```
Delete a book.

---

#### Categories
```http
GET /api/categories
```
Get all categories.

---

# Setup (Development)

## 1. Install Dependencies

### In project root
```bash
npm install
```

### In backend folder
```bash
cd backend
npm install
```

---

## 2. Run Backend

### Development mode
```bash
npm run dev
```

### Run once
```bash
npm start
```

The backend runs on port 3001 by default.

Note:
- Data is stored in memory
- Restarting the backend will reset all data

---

## 3. Run the Mobile App (Expo)

From project root:

```bash
npx expo start
```

Open the app using:
- iOS simulator
- Android emulator
- Physical device

If using a physical device:
- Use Expo Tunnel
- Or update the backend URL in `config.js` with your PC IP

Example:
```bash
http://192.168.1.42:3001/api
```

---

# Connecting App to Backend

Default setup:
- iOS simulator → localhost
- Android emulator → 10.0.2.2

For a real device:
1. Connect both phone and PC to the same WiFi
2. Open `config.js`
3. Replace the base URL with your PC IP address

---

# Demo Credentials

```txt
Username: admin
Password: password123
```

---

# Known Limitations / Incomplete Features

- Data is stored in memory only
- Restarting the backend removes all changes
- Authentication is for demo purposes only
- No image upload support
- Minimal validation
- No database or persistent storage

---

# Screenshots
![alt text](<WhatsApp Image 2026-05-24 at 12.02.36 AM (1).jpeg>)
![alt text](<WhatsApp Image 2026-05-24 at 12.02.36 AM.jpeg>)
![alt text](<WhatsApp Image 2026-05-24 at 12.02.37 AM.jpeg>)
![alt text](<WhatsApp Image 2026-05-24 at 12.05.06 AM.jpeg>)
![alt text](<WhatsApp Image 2026-05-24 at 12.05.07 AM.jpeg>)

