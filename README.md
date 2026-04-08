📦 Capstone Project – React Redux CRUD (AddToCart App)
🚀 Project Overview

This project is a React + Redux Toolkit based web application developed as part of a capstone assessment.
The application allows users to manage products with full CRUD operations and integrates with a REST API.

It demonstrates strong concepts of:

React forms
Redux state management
API integration
Real-time UI updates
🛠️ Tech Stack
⚛️ React JS
🧠 Redux Toolkit (createSlice, createAsyncThunk)
🌐 REST API Integration
🎨 CSS / Bootstrap (if used)
✨ Features
📝 Add Product Form
Users can add new products with fields:
Product Name
Price
Offer Price
Quantity
Description
Photo
Added Date
Form validation applied before submission
Data is sent to API using POST request
📋 View Products
Fetch data from API using GET request
Display products in table format
Columns include:
Name
Price
Quantity
Description
Shows "No records found" when empty
🔍 Search & Filter
Real-time search functionality
Filter products based on name
✏️ Edit Product
Edit button available for each record
Updates data using PUT request
Changes reflected instantly in UI
🗑️ Delete Product
Delete button for each product
Confirmation before deletion
Removes data using DELETE request
UI updates immediately
🧠 Redux Implementation
Used createSlice for state management
Used createAsyncThunk for API calls:
Fetch products
Add product
Update product
Delete product
Used:
useDispatch
useSelector
