# 🛍️ ShopeEase – Product Grid Application

## Project Overview

ShopeEase is a responsive e-commerce frontend application developed using React and Vite.

The application displays mock products and allows users to search, filter, sort products by price, and add products to a shopping cart.

This project was developed as part of the FE-044 Frontend Development Individual Assignment.

## 🚀 Technologies Used

- React.js
- JavaScript (JSX)
- CSS3
- Vite
- Git and GitHub

## ✨ Features

- **Product Display:** Displays products using reusable product cards.
- **Search Products:** Search products by their names.
- **Category Filter:** Filter products according to their categories.
- **Price Sorting:** Sort products from low to high and high to low.
- **Shopping Cart:** Add products, update quantities, and remove items.
- **Loading State:** Displays a loading message while products are loading.
- **Error State:** Displays an error message when an error occurs.
- **Empty State:** Displays a message when no matching products are found.
- **Invalid Data Handling:** Handles invalid product data.
- **Responsive Design:** Provides a layout suitable for different screen sizes.

## 📁 Project Structure

```text
ShopeEase/
│
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── ProductCard.jsx
│   │   ├── ProductGrid.jsx
│   │   ├── Cart.jsx
│   │   └── Footer.jsx
│   │
│   ├── App.jsx
│   ├── App.css
│   └── index.css
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## 🧩 Reusable ProductGrid Component

The ProductGrid component is designed to be reusable.

### Component Props

| Prop | Type | Description |
|---|---|---|
| products | Array | List of product objects |
| onAddToCart | Function | Handles adding products to the cart |
| isLoading | Boolean | Controls the loading state |
| error | String or null | Displays an error message |

### Product Data Structure

Each product contains:

- id
- name
- category
- price
- rating
- image

### Integration Example

```jsx
<ProductGrid
  products={products}
  onAddToCart={addToCart}
/>
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/simrankamble1907/ShopeEase.git
```

### 2. Open the project folder

```bash
cd ShopeEase
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal.

## 🧪 Testing

The following product-grid interactions were checked:

- Searching for a product.
- Filtering products by category.
- Sorting products by price.
- Displaying an empty state for unmatched searches.

Loading, error, and invalid-data handling are included in the component.

## 🎯 Project Objective

The objective of this project is to demonstrate frontend development skills, React component