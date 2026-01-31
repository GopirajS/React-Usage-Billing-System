import { BrowserRouter, Routes, Route } from 'react-router-dom'
import AdminLayout from './components/AdminLayout'
import Dashboard from './pages/admin/Dashboard'
import Users from './pages/admin/Users'
import Plans from './pages/admin/Plans'
import Subscription from './pages/admin/Subscription'
import Login from './pages/auth/Login'
import Registore from './pages/auth/Registore'

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="users" element={<Users />} />
          <Route path="plans" element={<Plans />} />
          <Route path="subscription" element={<Subscription />} />
        </Route>

        <Route path="/login" element={<Login />} />
        <Route path="/registor" element={<Registore />} />


      </Routes>
    </BrowserRouter>
  )
}

export default App
