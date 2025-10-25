import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import NotFound from './pages/NotFound';
import Loginngo from './pages/Loginngo';

export default function AppRoutes() {
  const { user } = useAuth();

  return (
    <Routes>
      {/* Default route */}
      <Route 
        path="/" 
        element={user ? <Navigate to="/dashboard" /> : <Loginngo />} 
      />
      
      {/* Auth routes */}
      <Route 
        path="/loginngo" 
        element={user ? <Navigate to="/dashboard" /> : <Loginngo />} 
      />
      <Route 
        path="/login" 
        element={user ? <Navigate to="/dashboard" /> : <Login />} 
      />
      <Route 
        path="/signup" 
        element={user ? <Navigate to="/dashboard" /> : <Signup />} 
      />
      
      {/* Protected routes */}
      <Route 
        path="/dashboard" 
        element={user ? <Dashboard /> : <Navigate to="/loginngo" />} 
      />
      <Route 
        path="/home" 
        element={user ? <Home /> : <Navigate to="/loginngo" />} 
      />
      
      {/* Catch-all route */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}