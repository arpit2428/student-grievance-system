# Student Grievance Management System

A complete full-stack MERN (MongoDB Atlas + Express.js + React.js + Node.js) web application for managing student grievances.

## Features

- **User Authentication**: Secure registration and login with JWT tokens
- **Grievance Management**: Create, read, update, and delete grievances
- **Search Functionality**: Search grievances by title (case-insensitive)
- **Category Management**: Organize grievances by categories (Academic, Hostel, Transport, Other)
- **Status Tracking**: Track grievance status (Pending, Resolved)
- **Protected Routes**: JWT-protected API endpoints and dashboard
- **Responsive UI**: Clean and functional user interface
- **Error Handling**: Comprehensive error handling and validation

## Project Structure

```
grievance-system/
├── backend/
│   ├── models/
│   │   ├── Student.js
│   │   └── Grievance.js
│   ├── routes/
│   │   ├── auth.js
│   │   └── grievances.js
│   ├── middleware/
│   │   └── protect.js
│   ├── server.js
│   ├── package.json
│   ├── .env
│   └── .env.example
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── ProtectedRoute.jsx
    │   │   ├── GrievanceForm.jsx
    │   │   ├── GrievanceForm.css
    │   │   ├── GrievanceList.jsx
    │   │   ├── GrievanceList.css
    │   │   ├── GrievanceItem.jsx
    │   │   └── GrievanceItem.css
    │   ├── pages/
    │   │   ├── RegistrationForm.jsx
    │   │   ├── LoginForm.jsx
    │   │   ├── Dashboard.jsx
    │   │   └── Dashboard.css
    │   ├── api.js
    │   ├── App.jsx
    │   ├── App.css
    │   ├── main.jsx
    │   └── index.css
    ├── index.html
    ├── package.json
    ├── vite.config.js
    ├── .env
    └── .env.example
```

## Prerequisites

- Node.js (v14 or higher)
- MongoDB Atlas account
- npm or yarn

## Setup Instructions

### 1. Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd grievance-system/backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables:
   - Copy `.env.example` to `.env`
   - Update the following variables:
     ```
     MONGO_URI=mongodb+srv://username:password@cluster-name.mongodb.net/grievance-db?retryWrites=true&w=majority
     JWT_SECRET=your_super_secret_jwt_key_here_change_this_in_production
     PORT=5000
     ```

4. Start the backend server:
   ```bash
   npm start
   ```
   The server will run on `http://localhost:5000`

### 2. Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd grievance-system/frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables:
   - Copy `.env.example` to `.env`
   - Update the API URL (optional, default is `http://localhost:5000/api`):
     ```
     VITE_API_URL=http://localhost:5000/api
     ```

4. Start the development server:
   ```bash
   npm run dev
   ```
   The frontend will run on `http://localhost:5173`

## Environment Variables

### Backend (`.env`)

| Variable | Description | Example |
|----------|-------------|---------|
| `MONGO_URI` | MongoDB Atlas connection string | `mongodb+srv://...` |
| `JWT_SECRET` | Secret key for JWT token signing | `your_secret_key` |
| `PORT` | Server port | `5000` |

### Frontend (`.env`)

| Variable | Description | Example |
|----------|-------------|---------|
| `VITE_API_URL` | Backend API base URL | `http://localhost:5000/api` |

## API Endpoints

### Authentication Routes (`/api/auth`)

#### Register
```
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}

Response (201):
{
  "success": true,
  "message": "Student registered successfully"
}
```

#### Login
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}

Response (200):
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "message": "Login successful"
}
```

### Grievance Routes (`/api/grievances`) - All Protected with JWT

#### Create Grievance
```
POST /api/grievances
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Lab Equipment Issue",
  "description": "The microscopes in Lab 2 are not working properly",
  "category": "Academic"
}

Response (201):
{
  "success": true,
  "message": "Grievance submitted successfully",
  "grievance": { ... }
}
```

#### Get All Grievances
```
GET /api/grievances
Authorization: Bearer <token>

Response (200):
{
  "success": true,
  "count": 5,
  "grievances": [ ... ]
}
```

#### Search Grievances by Title
```
GET /api/grievances/search?title=equipment
Authorization: Bearer <token>

Response (200):
{
  "success": true,
  "count": 2,
  "grievances": [ ... ]
}
```

#### Get Single Grievance
```
GET /api/grievances/:id
Authorization: Bearer <token>

Response (200):
{
  "success": true,
  "grievance": { ... }
}
```

#### Update Grievance
```
PUT /api/grievances/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Updated Title",
  "description": "Updated description",
  "category": "Hostel",
  "status": "Resolved"
}

Response (200):
{
  "success": true,
  "message": "Grievance updated successfully",
  "grievance": { ... }
}
```

#### Delete Grievance
```
DELETE /api/grievances/:id
Authorization: Bearer <token>

Response (200):
{
  "success": true,
  "message": "Grievance deleted successfully"
}
```

#### Health Check
```
GET /api/health

Response (200):
{
  "success": true,
  "message": "Server is running"
}
```

## Database Schemas

### Student Schema
```javascript
{
  _id: ObjectId,
  name: String (required),
  email: String (required, unique),
  password: String (required, hashed with bcrypt),
  createdAt: Date (auto),
  updatedAt: Date (auto)
}
```

### Grievance Schema
```javascript
{
  _id: ObjectId,
  title: String (required),
  description: String (required),
  category: String (enum: ["Academic", "Hostel", "Transport", "Other"], required),
  status: String (enum: ["Pending", "Resolved"], default: "Pending"),
  studentId: ObjectId (ref: "Student", required),
  createdAt: Date (auto),
  updatedAt: Date (auto)
}
```

## Features in Detail

### Authentication
- Password hashing using bcrypt (salt rounds: 10)
- JWT token generation and verification
- Tokens expire in 24 hours
- Automatic redirect to login for unauthorized access

### Grievance Management
- Create, read, update, and delete grievances
- Ownership verification (users can only access their own grievances)
- Search with case-insensitive regex
- Track grievance status and category

### UI Components
- **RegistrationForm**: User registration page
- **LoginForm**: User login page
- **Dashboard**: Main page with grievance management
- **GrievanceForm**: Form to submit new grievances
- **GrievanceList**: Display grievances as cards
- **GrievanceItem**: Individual grievance with edit/delete options
- **ProtectedRoute**: Route guard for authenticated pages

## Error Handling

The application handles the following errors:

- **400 Bad Request**: Missing or invalid fields
- **401 Unauthorized**: Invalid credentials or missing/invalid token
- **403 Forbidden**: User doesn't have permission
- **404 Not Found**: Resource not found
- **500 Internal Server Error**: Server errors

## Deployment

### Backend Deployment (Render)

1. Create a Render account and connect your GitHub repository
2. Create a new Web Service
3. Set the build command: `npm install`
4. Set the start command: `npm start`
5. Add environment variables:
   - `MONGO_URI`
   - `JWT_SECRET`
6. Deploy

### Frontend Deployment (Vercel or Render)

**Option 1: Vercel**
1. Connect your GitHub repository to Vercel
2. Set the build command: `npm run build`
3. Set the output directory: `dist`
4. Add environment variable: `VITE_API_URL` (your deployed backend URL)
5. Deploy

**Option 2: Render**
1. Create a Static Site on Render
2. Set the build command: `npm run build`
3. Set the publish directory: `dist`
4. Add environment variable: `VITE_API_URL` (your deployed backend URL)
5. Deploy

## Technologies Used

### Backend
- **Express.js**: Web framework
- **Mongoose**: MongoDB ODM
- **bcrypt**: Password hashing
- **JWT**: Authentication
- **CORS**: Cross-origin requests
- **dotenv**: Environment variables

### Frontend
- **React**: UI library
- **React Router DOM**: Routing
- **Axios**: HTTP client
- **Vite**: Build tool
- **CSS3**: Styling

## Testing

You can test the API using Postman or cURL:

1. Register a user
2. Login to get a JWT token
3. Use the token in the Authorization header for protected routes

Example cURL request:
```bash
curl -X GET http://localhost:5000/api/grievances \
  -H "Authorization: Bearer <your_token>"
```

## Security Considerations

- Always use strong JWT_SECRET in production
- Keep sensitive credentials in .env files
- Use HTTPS in production
- Validate and sanitize user inputs
- Implement rate limiting in production
- Use CORS appropriately
- Never return passwords in API responses

## Troubleshooting

### MongoDB Connection Error
- Verify MONGO_URI is correct
- Check IP whitelist on MongoDB Atlas
- Ensure credentials are correct

### CORS Error
- Check that the frontend URL is allowed in CORS configuration
- Verify the API_URL in frontend matches the backend URL

### Token Issues
- Ensure JWT_SECRET is consistent across requests
- Check token expiration (24 hours)
- Verify Authorization header format: `Bearer <token>`

### Port Already in Use
- Change the PORT in .env file
- Or kill the process using the port

## License

This project is open source and available under the MIT License.

## Support

For issues and questions, please refer to the code comments and error messages. The application includes comprehensive error handling and validation messages to guide users.

## Contributing

Feel free to fork this project and submit pull requests for any improvements.
