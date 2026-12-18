<div align="center">

# FixOnWay

**Your Roadside Assistance, Just a Click Away.**

A smart roadside assistance platform that connects stranded vehicle owners with nearby mechanics and emergency services.

</div>

---

## Overview

FixOnWay is a web-based roadside assistance platform designed to help vehicle owners during unexpected roadside emergencies. It connects users with nearby mechanics and provides services such as vehicle repair assistance and emergency fuel delivery.

The platform simplifies the process of requesting roadside assistance by allowing users to submit service requests, share their current location, and track assigned mechanics in real time.

FixOnWay aims to make roadside assistance faster, more accessible, and more reliable through location-based services and intelligent request management.

## Key Features

- User Registration and Authentication
- Secure Login with JWT Authentication
- Email Verification using OTP
- User Profile Management
- Profile Picture Upload and Management
- Roadside Assistance Requests
- Emergency Fuel Delivery
- Live User Location Detection
- Location-Based Mechanic Discovery
- Real-Time Mechanic Tracking
- Mechanic Availability Management
- First-Accepted Mechanic Assignment
- Dynamic Service Pricing Based on Distance
- Service Request Status Tracking
- Emergency Assistance
- Service History Management
- Invoice Generation
- Ratings and Reviews
- Admin Dashboard and Analytics

## Technology Stack

**Frontend**
- React.js
- JavaScript (JSX)
- HTML5
- CSS3
- Axios
- React Router
- Lucide React

**Backend**
- Java 25
- Spring Boot
- Spring Security
- Spring Data JPA
- Hibernate
- Spring Web
- Spring Validation
- Spring Mail
- JWT Authentication
- Maven

**Database**
- PostgreSQL
- Neon Database

**Deployment and Tools**
- Vercel
- Railway
- Git and GitHub
- IntelliJ IDEA
- Visual Studio Code
- Postman

## System Architecture

FixOnWay follows a client-server architecture.

**Frontend Layer**

The React application provides the user interface for registration, authentication, service requests, location sharing, mechanic tracking, and profile management.

**Backend Layer**

The Spring Boot application handles business logic, authentication, authorization, service request processing, mechanic assignment, and communication with the database.

**Database Layer**

PostgreSQL stores user information, authentication details, service requests, mechanic information, and other application data.

**External Integrations**

The platform is designed to integrate location and mapping services for location detection, distance calculation, and real-time mechanic tracking.

## Application Workflow

1. Users register and verify their email address.
2. Users log in securely using their credentials.
3. Users select the required roadside assistance service.
4. Users share their current location.
5. The system identifies eligible nearby mechanics.
6. Service requests are broadcast to eligible mechanics.
7. The first available mechanic to accept the request gets assigned.
8. Users can track the assigned mechanic's location.
9. The mechanic provides the requested service.
10. The service request is completed and recorded in the user's history.

## Project Structure

```text
FixOnWay/
│
├── backend/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/fixonway/
│   │   │   │   ├── config/
│   │   │   │   ├── controller/
│   │   │   │   ├── dto/
│   │   │   │   ├── entity/
│   │   │   │   ├── enums/
│   │   │   │   ├── exception/
│   │   │   │   ├── repository/
│   │   │   │   ├── security/
│   │   │   │   ├── service/
│   │   │   │   └── FixOnWayApplication.java
│   │   │   └── resources/
│   │   │       └── application.properties
│   │   └── test/
│   └── pom.xml
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

## Installation and Setup

**Prerequisites**

- Java 25 or later
- Node.js 22 or later
- PostgreSQL database
- Maven
- Git

**1. Clone the Repository**

```bash
git clone <repository-url>
cd FixOnWay
```

**2. Backend Setup**

Navigate to the backend directory.

```bash
cd backend
```

Configure the required environment variables:

```properties
DB_URL=your_database_url
DB_USERNAME=your_database_username
DB_PASSWORD=your_database_password

JWT_SECRET=your_jwt_secret

MAIL_USERNAME=your_email
MAIL_PASSWORD=your_email_app_password
```

Run the Spring Boot application.

```bash
mvn spring-boot:run
```

The backend will start on the configured server port.

**3. Frontend Setup**

Navigate to the frontend directory.

```bash
cd frontend
```

Install dependencies.

```bash
npm install
```

Configure the backend API URL in the frontend environment file.

```env
VITE_API_BASE_URL=your_backend_api_url
```

Start the development server.

```bash
npm run dev
```

The frontend will be available at the local development URL provided by Vite.

## Security

- JWT-based authentication
- Password encryption
- Role-based authorization
- Email OTP verification
- Protected API endpoints
- Environment-based configuration
- Secure database connectivity

## Future Enhancements

- Dedicated Mechanic Application
- Advanced Real-Time GPS Tracking
- WebSocket-Based Communication
- Online Payment Integration
- Automated Mechanic Matching
- AI-Powered Assistance
- Advanced Admin Analytics
- Mobile Application

## Project Status

**Ongoing Development**

FixOnWay is actively being developed, with continuous improvements to authentication, roadside assistance workflows, location services, mechanic management, and real-time tracking.

## Developer

**Tirupathi Gagan**

B.Tech – Computer Science and Engineering (Data Science)

GitHub: https://github.com/gagantirupathi07

LinkedIn: https://www.linkedin.com/in/gagan-tirupathi-4617a03a4/

---

**FixOnWay – Making Every Roadside Emergency Easier to Handle.**
