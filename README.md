# Bananawies Backend

Backend REST API untuk aplikasi **Bananawies**, sebuah aplikasi UMKM yang menyediakan informasi dan pengelolaan produk pisang Cavendish.

## About the Project

Bananawies dikembangkan untuk membantu proses pengelolaan produk pisang secara digital. Backend berfungsi sebagai penghubung antara aplikasi Flutter dan database MySQL.

## Tech Stack

- **Node.js** – JavaScript runtime.
- **Express.js** – Backend framework untuk REST API.
- **MySQL** – Database management system.
- **Aiven** – Cloud database hosting.
- **Cloudinary** – Image storage.
- **JWT** – Authentication.
  
## Features

- User registration and login.
- Authentication using JWT.
- Product management (CRUD).
- Upload product images.
- Product data retrieval.
- Role-based access for Admin and Customer.

## Database

Database menggunakan MySQL dengan beberapa tabel utama:

- `users`
- `products`
- `ripeness_levels`
- `orders`
- `order_details`

## Project Structure

```text
bananawies-backend/
├── config/
├── controllers/
├── middleware/
├── routes/
├── .gitignore
├── package.json
├── package-lock.json
└── server.js
```

## Installation

1. Clone repository:

```bash
git clone https://github.com/nedyynaa/Bananawies-backend.git
```

2. Masuk ke folder project:

```bash
cd Bananawies-backend
```

3. Install dependencies:

```bash
npm install
```

4. Configure environment variables in `.env`.

5. Run the server:

```bash
npm start
```

## API Base URL

```text
http://localhost:3000/api
```

## Developer

Developed as part of a vocational school software engineering project (Rekayasa Perangkat Lunak).

**Project Name:** Bananawies
