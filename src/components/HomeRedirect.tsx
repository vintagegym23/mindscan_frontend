import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import HomePage from '../pages/HomePage'; // Import your actual HomePage

export default function HomeRedirect() {
  const { token } = useAuth(); // Get the token from your context

  // If the user has a token (is logged in), redirect to the dashboard
  if (token) {
    return <Navigate to="/dashboard" replace />;
  }

  // If the user is not logged in, show the regular HomePage
  return <HomePage />;
}