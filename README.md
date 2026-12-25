Campus Placement & Application Tracker

A full-stack web application designed to organize and track off-campus job applications, online assessment schedules, and interview stages in one place.

Tech Stack

• Backend: Java, Spring Boot, Spring Data JPA, RESTful APIs
• Frontend: React.js, JavaScript (ES6+), HTML5, CSS3
• Database: MySQL

Key Features

• Application Management: Add new job applications with company name, role, and application date.
• Dynamic Status Tracking: Update interview progress in real time (Applied, Test Scheduled, Interview, Selected).
• Instant Search Filter: Quickly filter recorded applications by company name or job role.
• Validation & Error Handling: Server-side input validation with proper HTTP status code responses.

Project Structure

• backend/ - Spring Boot REST APIs, JPA Entity, Repository, and MySQL database schema.
• frontend/ - React.js user interface and API integration.

Setup & Execution

1. Execute backend/database.sql in MySQL to create the placement_tracker database and table.
2. Configure your MySQL credentials in backend/application.properties and run the Spring Boot application on port 8080.
3. Start the React frontend (frontend/App.js) on http://localhost:3000.
