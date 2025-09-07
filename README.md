# Full-Stack Booking Application

A complete web application with user authentication, search functionality, image management, booking system, payment processing, and email notifications.

## Features

- **Home Page**: Landing page with navigation to all key modules
- **Authentication**: Secure user login and signup with JWT
- **Search Functionality**: Search items/data in the database
- **Images Module**: Upload, view, and manage images
- **Booking System**: Make reservations with confirmation
- **Payment Gateway**: Integration with Stripe
- **Email Service**: Automated email notifications
- **Database**: MongoDB for storing users, bookings, images, and payment data

## Tech Stack

- **Frontend**: React with TailwindCSS
- **Backend**: Node.js with Express
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT
- **Payment**: Stripe API
- **Email**: Nodemailer

## Project Structure

```
booking-app/
├── frontend/           # React frontend
├── backend/            # Express backend
├── docker-compose.yml  # Docker configuration
└── README.md           # Project documentation
```

## Getting Started

### Prerequisites

- Node.js (v14+)
- MongoDB
- npm or yarn

### Installation

1. Clone the repository
2. Install backend dependencies:
   ```
   cd backend
   npm install
   ```
3. Install frontend dependencies:
   ```
   cd frontend
   npm install
   ```

### Configuration

1. Create a `.env` file in the backend directory with the following variables:
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/booking-app
   JWT_SECRET=your_jwt_secret
   STRIPE_SECRET_KEY=your_stripe_secret_key
   EMAIL_USER=your_email@example.com
   EMAIL_PASS=your_email_password
   ```

### Running the Application

1. Start the backend server:
   ```
   cd backend
   npm run dev
   ```
2. Start the frontend development server:
   ```
   cd frontend
   npm start
   ```
3. Access the application at `http://localhost:3000`

## Docker Deployment

To run the application using Docker:

```
docker-compose up
```

## License

MIT