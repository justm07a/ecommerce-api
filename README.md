# E-Commerce API

A simple RESTful E-Commerce API built with **Node.js**, **Express.js**, **MongoDB**, and **Mongoose** using the MVC architecture.

## Features

* CRUD operations for Categories
* CRUD operations for Products
* Shopping Cart
* Order Checkout
* MongoDB Atlas integration
* Input Validation
* Error Handling

## Project Structure

```text
ecommerce-api/
│
├── config/
├── controllers/
├── middleware/
├── models/
├── routes/
├── .env
├── package.json
└── index.js
```

## Technologies

* Node.js
* Express.js
* MongoDB Atlas
* Mongoose
* express-validator
* dotenv

## Installation

Clone the repository and install the required packages:

```bash
npm install
```

The project includes a `.env` file with the required environment variables. If needed, update the values to match your local MongoDB Atlas configuration.

Run the server:

```bash
npm start
```

For development:

```bash
npm run dev
```

## API Modules

### Categories

* Create Category
* Get All Categories
* Update Category
* Delete Category

### Products

* Create Product
* Get All Products
* Get Product by ID
* Update Product
* Delete Product

### Cart

* Add Product
* Update Quantity
* Remove Product
* View Cart

### Orders

* Checkout
* Get All Orders

## Author

Mohamed Ehab