import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import AdminLayout from './components/AdminLayout'
import Dashboard from './pages/admin/Dashboard'
import Users from './pages/admin/Users'
import Plans from './pages/admin/Plans'
import Subscription from './pages/admin/Subscription'
import UsageLogs from './pages/admin/UsageLogs'
import Login from './pages/auth/Login'
import Registore from './pages/auth/Registore'
import { AuthProvider, useAuth } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'

const PublicRoute = ({ children }) => {
    const { isAuthenticated, loading } = useAuth();

    if (loading) {
        return <div>Loading...</div>;
    }

    if (isAuthenticated) {
        return <Navigate to="/" replace />;
    }

    return children;
};

function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <Routes>

                    {/* Public routes - accessible only when not logged in */}
                    <Route path="/login" element={<PublicRoute> <Login /> </PublicRoute>} />

                    {/* Protected routes - only accessible when logged in */}
                    <Route path="/" element={<ProtectedRoute> <AdminLayout /> </ProtectedRoute>}>
                        <Route index element={<Dashboard />} />
                        <Route path="users" element={<Users />} />
                        <Route path="plans" element={<Plans />} />
                        <Route path="subscription" element={<Subscription />} />
                        <Route path="usage-logs/:subId" element={<UsageLogs />} />
                    </Route>

                    {/* only for client registration not Admin Registratoin */}
                    <Route path="/registor" element={<Registore />} />

                    {/* Fallback route */}
                    <Route path="*" element={<Navigate to="/" replace />} />

                </Routes>
            </BrowserRouter>
        </AuthProvider>
    )
}

export default App
