# UPYOG Multi-Tenant Platform  
## Property Tax Analytics Dashboard

UPYOG Multi-Tenant Platform is a full-stack analytics dashboard designed to monitor and analyze property tax data across multiple cities. The application provides real-time insights into tax collections, approval status, pending applications, and city-wise comparisons through interactive charts and KPI cards.

The project was built to simulate a smart governance analytics platform where administrators can easily track property-related metrics from a centralized dashboard.

---

# Features

### Dashboard Analytics
- Total registered properties
- Approved properties
- Rejected properties
- Pending properties
- Total tax collection

### Interactive Charts
- City-wise collection comparison
- Approved vs Rejected vs Pending analysis

### Multi-City Filtering
Users can filter analytics for specific cities dynamically.

### AI Summary Assistant
Generates quick summaries and insights from property data.

### PostgreSQL Integration
All property records are stored and fetched from PostgreSQL instead of static JSON files.

---

# Tech Stack

## Frontend
- React.js
- Recharts
- CSS

## Backend
- Node.js
- Express.js

## Database
- PostgreSQL

---

# Project Structure

dashboard/
│
├── backend/
│   ├── db.js
│   ├── seed.js
│   ├── server.js
│   ├── .env
│   ├── properties (1).json
│   └── package.json
│
├── src/
│   ├── components/
│   ├── App.js
│   └── App.css
│
└── package.json

---

# PostgreSQL Setup

## Step 1 — Install PostgreSQL

Download and install PostgreSQL:

https://www.postgresql.org/download/

During installation, also install pgAdmin.

---

## Step 2 — Create Database

Open pgAdmin and create a database named:

NIUA

---

## Step 3 — Configure Environment Variables

Inside the backend folder, create a `.env` file:

backend/.env

Add the following:

DB_USER=postgres  
DB_HOST=localhost  
DB_NAME=NIUA  
DB_PASSWORD=your_postgres_password  
DB_PORT=5432

Replace `your_postgres_password` with your actual PostgreSQL password.

---

# Backend Setup

## Step 1 — Navigate to Backend

cd backend

---

## Step 2 — Install Dependencies

npm install

---

## Step 3 — Seed Database

This step imports the property JSON data into PostgreSQL.

node seed.js

If successful, you will see:

Database seeded successfully

---

## Step 4 — Start Backend Server

node server.js

Expected output:

Backend running on http://localhost:5000

---

# Frontend Setup

## Step 1 — Move to Frontend

cd ..

---

## Step 2 — Install Dependencies

npm install

---

## Step 3 — Start React Application

npm start

The application will run at:

http://localhost:3000

---

# API Endpoints

## KPI API

GET /api/kpi

Returns:
- Total properties
- Approved properties
- Rejected properties
- Pending properties
- Total collection amount

---

## Chart API

GET /api/chart

Returns city-wise analytics for charts.

---

## Summary API

GET /api/summary

Returns summarized insights for the AI assistant.

---

## Properties API

GET /api/properties

Returns all property records from PostgreSQL.

---

# Database Schema

Table Name: properties

Main columns:
- property_id
- tenant
- owner_name
- property_type
- ward
- area_sqft
- status
- annual_tax_inr
- collection_inr
- registration_date
- floor_count
- address

---

# Application Workflow

React Frontend  
↓  
Express Backend APIs  
↓  
PostgreSQL Database

---

# Future Enhancements

- Authentication and authorization
- Real-time analytics updates
- Report export functionality
- Advanced AI insights
- Cloud deployment support

---



LinkedIn:
https://www.linkedin.com/in/rutika-ambadkar-369a21257
