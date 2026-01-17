import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import RoleSelection from './pages/RoleSelection';
import StudentDashboard from './pages/StudentDashboard';
import ProfessionalDashboard from './pages/ProfessionalDashboard';
import ExamSummary from './pages/student/ExamSummary';
import ExplainLike15 from './pages/student/ExplainLike15';
import StructuredNotes from './pages/student/StructuredNotes';
import Flashcards from './pages/student/Flashcards';
import Quiz from './pages/student/Quiz';
import ProfessionalView from './pages/professional/ProfessionalView';

// Protected Route Mock
const ProtectedRoute = ({ children }) => {
  const user = JSON.parse(localStorage.getItem('rockflow_user'));
  if (!user) return <Navigate to="/login" />;
  return children;
};

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-background text-white selection:bg-primary/30">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route
            path="/role-selection"
            element={
              <ProtectedRoute>
                <RoleSelection />
              </ProtectedRoute>
            }
          />

          {/* Student Routes */}
          <Route
            path="/student"
            element={
              <ProtectedRoute>
                <StudentDashboard />
              </ProtectedRoute>
            }
          />
          <Route path="/student/summary" element={<ProtectedRoute><ExamSummary /></ProtectedRoute>} />
          <Route path="/student/explain" element={<ProtectedRoute><ExplainLike15 /></ProtectedRoute>} />
          <Route path="/student/notes" element={<ProtectedRoute><StructuredNotes /></ProtectedRoute>} />
          <Route path="/student/flashcards" element={<ProtectedRoute><Flashcards /></ProtectedRoute>} />
          <Route path="/student/quiz" element={<ProtectedRoute><Quiz /></ProtectedRoute>} />

          {/* Professional Routes */}
          <Route
            path="/professional"
            element={
              <ProtectedRoute>
                <ProfessionalDashboard />
              </ProtectedRoute>
            }
          />
          <Route path="/professional/view" element={<ProtectedRoute><ProfessionalView /></ProtectedRoute>} />

          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
