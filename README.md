# Frontend - Madras IIT Project

A React-based frontend application for the Madras IIT Project with geocoding capabilities, subscription management, and user authentication.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

### Environment Configuration

Create a `.env` file in the root directory:

```env
# API Base URL
VITE_API_BASE_URL=https://nodejs-express-geocoding.vercel.app

# Server Port (default: 3000)
VITE_PORT=3000
```

## 🔧 Configuration


### JWT Authentication

All API requests automatically include the JWT token:

```javascript
// Token is retrieved from localStorage and added to headers
const getAuthHeaders = () => {
  const headers = {
    'Content-Type': 'application/json',
  };
  
  const token = getToken(); // From localStorage
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  
  return headers;
};
```

### Server Configuration

Modify [`vite.config.js`](vite.config.js) for server settings:

```javascript
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000  // Change port here or use VITE_PORT env var
  }
});
```

## 📱 Pages & Features

### Authentication
- **Login** - User authentication with email/password
- **Registration** - New user signup

### Admin Dashboard
- **Dashboard** - Overview with stats (users, plans, subscriptions)
- **Users** - User management table
- **Plans** - Subscription plans display
- **Subscriptions** - Subscription management
- **Usage Logs** - View usage history

### Client Dashboard
- **Client Dashboard** - User dashboard with:
  - Active subscription display
  - Geocoding search functionality
  - Available plans with subscribe option

## 🖼️ Screenshots

### Login Page
![Login Page](/imgs/login.png)

*User authentication page with email and password fields*

### Admin Dashboard
![Admin Dashboard](/imgs/admin-dashboard.png)

*Admin overview showing total users, plans, and subscriptions*

### Users Management
![Users Page](/imgs/users.png)

*User management table with role badges*

### Client Dashboard
![Client Dashboard](/imgs/client-dashboard.png)

*Client dashboard with geocoding search*

### Geocoding Search
*Location search results with latitude, longitude, and timezone info*

## 🔐 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `VITE_API_BASE_URL` | Backend API base URL | `https://nodejs-express-geocoding.vercel.app` |
| `VITE_PORT` | Development server port | `3000` |

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

The build output will be in the `dist/` directory.

### Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

## 📝 API Endpoints

All endpoints are relative to the base URL:

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login` | User login |
| POST | `/api/auth/register` | User registration |
| GET | `/api/users` | Get all users (admin) |
| GET | `/api/dashboard` | Get dashboard stats |
| GET | `/api/plans` | Get subscription plans |
| GET | `/api/plans/subscriptions` | Get user subscriptions |
| POST | `/api/plans/subscribe` | Subscribe to a plan |
| GET | `/api/usage-logs/:subId` | Get usage logs |
| POST | `/api/geocoding` | Search location (geocoding) |


