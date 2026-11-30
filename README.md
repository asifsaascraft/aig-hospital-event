# AIG Hospital Event Management System — Backend

A comprehensive, production-deployed backend for the AIG Hospital Event Management System, built using **Node.js, Express.js, MongoDB, and Mongoose**.

The platform supports event management, multiple authentication systems, event registrations, sponsor management, accommodation allocation, travel management, session management, notifications, payments, and other event-related operations.

---

## Overview

The AIG Hospital Event Management System is designed to manage the complete event lifecycle through a centralized backend application.

It provides dedicated functionality for different users and operational teams, including administrators, event administrators, sponsors, users, and onsite operations.

The backend exposes RESTful APIs consumed by multiple frontend applications and manages authentication, authorization, business logic, database operations, file uploads, payment integration, and automated notifications.

## Technology Stack

| Category | Technologies |
|---|---|
| Runtime | Node.js |
| Backend Framework | Express.js 5 |
| Programming Language | JavaScript (ES Modules) |
| Database | MongoDB |
| ODM | Mongoose |
| Authentication | JWT, bcryptjs |
| Authorization | Role-Based Access Control |
| File Storage | AWS S3 |
| File Upload | Multer, Multer-S3 |
| Payment Gateway | Razorpay |
| Email Service | ZeptoMail |
| Scheduling | Node-Cron |
| QR Code | QRCode |
| Excel Processing | XLSX |
| Date & Time | Moment-Timezone |
| Validation | Express Validator |
| Security | Helmet |
| API Middleware | CORS, Cookie Parser, Compression |
| Logging | Morgan |

## Core Modules

The backend contains multiple modules covering different aspects of event operations.

### 1. Event Management
- Create, update, activate, deactivate, and delete events.
- Manage event information, dates, venues, departments, and organizers.
- Retrieve event details and event cards.
- Calculate dynamic event status such as Upcoming, Live, and Past.

### 2. Authentication & Authorization
- JWT-based authentication.
- Role-based access control.
- Protected routes and authorization middleware.
- Separate authentication workflows for different user categories.
- Cookie-based access token handling where configured.

### 3. User & Registration Management
- User management and authentication.
- Event registration management.
- Dynamic registration forms.
- Registration settings and registration slabs.
- Registration-related reports and operations.

### 4. Event Administration
- Event administrator management.
- Event assignment and event-specific operations.
- Event administration summaries.
- Department, organizer, venue, and event-group management.

### 5. Sponsor Management
- Sponsor creation and management.
- Sponsor authentication.
- Sponsor event registration.
- Sponsor categories and sponsor-specific operations.
- Sponsor quotas and allocation management.

### 6. Accommodation Management
- Hotel management.
- Room category management.
- Room inventory management.
- Sponsor accommodation quotas.
- Accommodation assignment and allocation.
- Accommodation-related reporting.

### 7. Travel Management
- Travel management and travel agent operations.
- Travel assignment.
- Sponsor travel quotas.
- Travel service assignment and management.

### 8. Sessions & Agenda Management
- Session management.
- Session halls and tracks.
- Speaker and speaker-type management.
- Session comments.
- App-related session functionality.

### 9. Onsite Event Operations
- Onsite authentication.
- Badge management.
- QR code-based scanning operations.
- Scan type management.

### 10. Communication & Notifications
- Email communication through ZeptoMail.
- Application notifications.
- Notification device management.
- Automated notification scheduling.
- Announcements and feedback management.

### 11. Payments & Financial Operations
- Razorpay payment integration.
- Payment-related APIs.
- Expense and income management.
- Expense categories and expense records.

### 12. Additional Modules
- Exhibitor management.
- Booth assignment.
- Faculty and speaker-related operations.
- Polls and quiz management.
- Workshop and banquet management.
- Support tickets.
- Contact management.
- Download and document operations.
- Quick links and terms and conditions.

---

## Project Structure

The application follows a modular structure with separate responsibilities for models, controllers, routes, middleware, configuration, and services.

```text
aig-hospital-event/
│
├── config/
│   ├── db.js
│   ├── dns.js
│   └── ...
│
├── controllers/
│   ├── eventController.js
│   ├── userController.js
│   └── ...
│
├── middlewares/
│   ├── authMiddleware.js
│   ├── uploadMiddleware.js
│   └── ...
│
├── models/
│   ├── Event.js
│   ├── User.js
│   └── ...
│
├── routes/
│   ├── eventRoutes.js
│   ├── userRoutes.js
│   └── ...
│
├── services/
│   └── notification/
│       └── notificationScheduler.service.js
│
├── utils/
│   └── ...
│
├── server.js
├── package.json
├── package-lock.json
└── .env
```

*This is a representative structure. Refer to the repository for the complete directory and file listing.*

---

## Installation & Setup

### Prerequisites

- Node.js
- npm
- MongoDB database
- AWS account and S3 bucket (for file storage)
- Required third-party service credentials

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the Project

```bash
cd aig-hospital-event
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the project root.

Configure the environment variables required by the application, including:

- Server port
- MongoDB connection
- JWT secret
- Frontend URLs
- AWS S3 credentials and bucket configuration
- Razorpay credentials
- ZeptoMail configuration
- Any other external service credentials used by the application

Refer to the configuration files and existing environment setup for the exact variable names.

**Important:** Never commit your actual `.env` file or production credentials to GitHub.

### 5. Run the Application

Development:

```bash
npm run dev
```

Production:

```bash
npm start
```

The default application port in `server.js` is `5000`, unless overridden by the `PORT` environment variable.

---

## Available Scripts

| Command | Description |
|---|---|
| `npm install` | Install project dependencies |
| `npm run dev` | Start the development server using Nodemon |
| `npm start` | Start the application using Node.js |

---

## API Information

The application exposes RESTful APIs through modular Express routers.

The main API prefix is:

```text
/api
```

Example public endpoints from the event routes:

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/api/events` | Retrieve all events | Public |
| GET | `/api/events/active` | Retrieve active events | Public |
| GET | `/api/events/:id` | Retrieve an event by ID | Public |
| GET | `/api/event-cards` | Retrieve event cards | Public |
| POST | `/api/events/:eventId/visit` | Track an event visit | Authenticated User |
| POST | `/api/admin/events` | Create an event | Admin |
| PUT | `/api/admin/events/:id` | Update an event | Admin |
| PATCH | `/api/admin/events/:id/status` | Update event status | Admin |
| DELETE | `/api/admin/events/:id` | Delete an event | Admin |

Authentication and authorization requirements vary by endpoint.

---

## Security & Middleware

The backend uses middleware to support application security and request processing.

- JWT authentication.
- Role-based route authorization.
- Password hashing using bcryptjs.
- HTTP security headers using Helmet.
- Cross-Origin Resource Sharing (CORS).
- Cookie parsing.
- Request logging using Morgan.
- Request validation using Express Validator.
- File upload handling through Multer and AWS S3 integration.

---

## External Integrations

| Service | Purpose |
|---|---|
| AWS S3 | File and document storage |
| Razorpay | Payment processing |
| ZeptoMail | Email communication |
| MongoDB | Application database |
| Node-Cron | Scheduled background operations |

---

## Deployment

The backend is designed to run as a Node.js server and can be deployed on a Linux-based cloud server.

Production deployment may use:

- PM2 for process management.
- Nginx as a reverse proxy.
- HTTPS/SSL for secure communication.
- Cloudflare for DNS and proxy management.
- AWS infrastructure and S3 for storage.

Production configuration and credentials should be maintained securely through environment variables.

---

## Development Notes

- The application uses JavaScript ES Modules.
- Express routers are organized by functional modules.
- Controllers contain application business logic.
- Mongoose models define database schemas and relationships.
- Middleware handles authentication, authorization, and request processing.
- Services handle reusable background and integration-related operations.

---

## License

This project is proprietary software developed for the AIG Hospital Event Management System.

Unauthorized distribution or commercial use is not permitted without appropriate permission.
