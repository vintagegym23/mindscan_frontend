import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import AssessmentPage from './pages/AssessmentPage';
import AppointmentsPage from './pages/AppointmentsPage';
import FeedbackPage from './pages/FeedbackPage';
import HomeRedirect from './components/HomeRedirect'; // Import the new redirect component

function App() {
  return (
    <Router>
      <AuthProvider> {/* AuthProvider wraps everything */}
        <div className="min-h-screen bg-gray-50 flex flex-col">
          <Navbar /> {/* Navbar is always visible */}
          <main className="flex-grow">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<HomeRedirect />} /> {/* Root path handles redirect */}
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />

              {/* Protected Routes */}
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <DashboardPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/assessment"
                element={
                  <ProtectedRoute>
                    <AssessmentPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/appointments"
                element={
                  <ProtectedRoute>
                    <AppointmentsPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/feedback"
                element={
                  <ProtectedRoute>
                    <FeedbackPage />
                  </ProtectedRoute>
                }
              />
              {/* You could add a 404 Not Found route here if needed */}
            </Routes>
          </main>
          <Footer /> {/* Footer is always visible */}
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;