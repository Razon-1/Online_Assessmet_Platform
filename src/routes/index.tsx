import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import EmployerLayout from '../layouts/EmployerLayout';
import CandidateLayout from '../layouts/CandidateLayout';
import { ProtectedRoute } from './ProtectedRoute';
import {
  EmployerLogin,
  EmployerDashboard,
  CreateTestForm,
  CandidatesList,
  CandidateLogin,
  CandidateDashboard,
  ExamScreen,
  ResultScreen,
} from '../components';

export const AppRoutes: React.FC = () => {
  return (
    <Router>
      <Routes>
        {/* Employer Routes */}
        <Route path="/employer/login" element={<EmployerLogin />} />
        <Route
          path="/employer/dashboard"
          element={
            <ProtectedRoute role="employer">
              <EmployerLayout>
                <EmployerDashboard />
              </EmployerLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/employer/create-test"
          element={
            <ProtectedRoute role="employer">
              <EmployerLayout>
                <CreateTestForm />
              </EmployerLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/employer/test/:testId/candidates"
          element={
            <ProtectedRoute role="employer">
              <EmployerLayout>
                <CandidatesList />
              </EmployerLayout>
            </ProtectedRoute>
          }
        />

        {/* Candidate Routes */}
        <Route path="/candidate/login" element={<CandidateLogin />} />
        <Route
          path="/candidate/dashboard"
          element={
            <ProtectedRoute role="candidate">
              <CandidateLayout>
                <CandidateDashboard />
              </CandidateLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/candidate/exam/:testId"
          element={
            <ProtectedRoute role="candidate">
              <ExamScreen />
            </ProtectedRoute>
          }
        />
        <Route
          path="/candidate/result"
          element={
            <ProtectedRoute role="candidate">
              <ResultScreen />
            </ProtectedRoute>
          }
        />

        {/* Default Route */}
        <Route path="/" element={<Navigate to="/employer/login" replace />} />
      </Routes>
    </Router>
  );
};
