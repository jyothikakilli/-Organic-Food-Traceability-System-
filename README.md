# 🌱 Organic Food Traceability System

A full-stack web application designed to improve transparency and traceability in the organic food supply chain. The system allows users to record, manage, and track organic food products from the farm through different stages of the supply chain until they reach the consumer.

## 📌 Project Overview

The Organic Food Traceability System helps maintain product information at different stages of the supply chain. Each product can be identified using a unique Product ID, making it easier to track its journey and verify its source.

The application provides a simple web interface for adding product details and retrieving supply-chain information.

## 🚀 Features

- 🌾 Add organic food product details
- 🔎 Search and track products using Product ID
- 🚚 Track products through different supply-chain stages
- 📋 View product and farmer information
- 🔐 Store product data securely in MySQL
- 📊 Improve supply-chain transparency
- 💻 Simple and responsive web interface
- 🔄 REST API-based backend

## 🛠️ Tech Stack

### Frontend
- HTML
- CSS
- JavaScript

### Backend
- Node.js
- Express.js

### Database
- MySQL

## 🏗️ System Architecture

```text
User
  ↓
Frontend
(HTML / CSS / JavaScript)
  ↓
Express.js REST API
  ↓
Node.js Server
  ↓
MySQL Database

# Project Structure
Organic-Food-Traceability-System/
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── server.js
├── package.json
├── package-lock.json
└── README.md
