# Portfolio Backend Server

Backend server for the portfolio contact form using Node.js, Express, and Nodemailer.

## Features

- Express.js server
- Nodemailer for sending emails
- CORS enabled for frontend communication
- Environment variables for secure email credentials

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Email Credentials

Create a `.env` file in the backend directory with your email credentials:

```env
PORT=5000
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
```

**Important:** For Gmail, you need to use an App Password instead of your regular password:
1. Go to Google Account settings
2. Enable 2-Step Verification
3. Go to Security > App Passwords
4. Generate a new app password
5. Use that password in the `.env` file

### 3. Start the Server

**Development mode (with auto-reload):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

The server will run on `http://localhost:5000`

## API Endpoints

### POST /api/send-email

Send an email from the contact form.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "message": "Your message here"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Email sent successfully!"
}
```

### GET /api/health

Health check endpoint.

**Response:**
```json
{
  "status": "ok",
  "message": "Server is running"
}
```

## Project Structure

```
backend/
├── server.js          # Main server file
├── package.json       # Dependencies
├── .env              # Environment variables (not in git)
└── .gitignore        # Git ignore file
```

## Troubleshooting

**Email not sending:**
- Verify your email credentials in `.env`
- For Gmail, ensure you're using an App Password
- Check if 2-Step Verification is enabled
- Verify the email service is not blocking the connection

**Server not starting:**
- Check if port 5000 is already in use
- Verify all dependencies are installed
- Check the console for error messages

## Security Notes

- Never commit `.env` file to version control
- Use strong, unique passwords
- Consider using a dedicated email service for production
- Implement rate limiting for production use
