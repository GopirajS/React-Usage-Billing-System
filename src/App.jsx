import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import AdminLayout from './components/AdminLayout'
import ClientLayout from './components/ClientLayout'
import Dashboard from './pages/admin/Dashboard'
import Users from './pages/admin/Users'
import Plans from './pages/admin/Plans'
import Subscription from './pages/admin/Subscription'
import UsageLogs from './pages/admin/UsageLogs'
import ClientDashboard from './pages/client/ClientDashboard'
import Login from './pages/auth/Login'
import Registore from './pages/auth/Registore'
import { AuthProvider, useAuth } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'

const PublicRoute = ({ children }) => {
    const { isAuthenticated } = useAuth();

    console.log(isAuthenticated,'isAuthenticated');

    if (isAuthenticated) {
        return <Navigate to="/" replace />;
    }

    return children;
};

// Role-based redirect component
const RoleBasedRedirect = () => {
    const { user } = useAuth();
    
    if (user?.role === 'client') {
        return <Navigate to="/client" replace />;
    }
    return <Navigate to="/" replace />;
};

function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <Routes>

                    {/* Public routes - accessible only when not logged in */}
                    <Route path="/login" element={<PublicRoute> <Login /> </PublicRoute>} />
                    <Route path="/registor" element={<PublicRoute> <Registore /> </PublicRoute>} />

                    {/* Admin routes - only accessible by admin */}
                    <Route path="/" element={<ProtectedRoute allowedRoles={['admin']}> <AdminLayout /> </ProtectedRoute>}>
                        <Route index element={<Dashboard />} />
                        <Route path="users" element={<Users />} />
                        <Route path="plans" element={<Plans />} />
                        <Route path="subscription" element={<Subscription />} />
                        <Route path="usage-logs/:subId" element={<UsageLogs />} />
                    </Route>

                    {/* Client routes - only accessible by client */}
                    <Route path="/client" element={<ProtectedRoute allowedRoles={['client']}> <ClientLayout /> </ProtectedRoute>}>
                        <Route index element={<ClientDashboard />} />
                    </Route>

                    {/* Redirect to appropriate dashboard based on role */}
                    <Route path="/dashboard" element={<RoleBasedRedirect />} />

                    {/* Fallback route */}
                    <Route path="*" element={<RoleBasedRedirect />} />

                </Routes>
            </BrowserRouter>
        </AuthProvider>
    )
}

export default App
