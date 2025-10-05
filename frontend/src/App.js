import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useAuthStore } from './store/useStore';
import Layout from './components/Layout/Layout';
import HomePage from './pages/HomePage';
import MarketsPage from './pages/MarketsPage';
import ChartsPage from './pages/ChartsPage';
import IdeasPage from './pages/IdeasPage';
import ToolsPage from './pages/ToolsPage';
import PricingPage from './pages/PricingPage';
import LoginPage from './pages/LoginPage';
import { Toaster } from './components/ui/toaster';

// Protected Route wrapper
function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuthStore();
  return isAuthenticated ? children : <Navigate to="/login" />;
}

// Public Route wrapper (redirect to home if authenticated)
function PublicRoute({ children }) {
  const { isAuthenticated } = useAuthStore();
  return !isAuthenticated ? children : <Navigate to="/" />;
}

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route 
            path="/login" 
            element={
              <PublicRoute>
                <LoginPage />
              </PublicRoute>
            } 
          />
          <Route 
            path="/register" 
            element={
              <PublicRoute>
                <LoginPage />
              </PublicRoute>
            } 
          />

          {/* Protected Routes with Layout */}
          <Route path="/" element={
            <Layout>
              <HomePage />
            </Layout>
          } />
          
          <Route path="/markets" element={
            <Layout>
              <MarketsPage />
            </Layout>
          } />
          
          <Route path="/charts" element={
            <Layout>
              <ChartsPage />
            </Layout>
          } />
          
          <Route path="/ideas" element={
            <Layout>
              <IdeasPage />
            </Layout>
          } />
          
          <Route path="/ideas/:id" element={
            <Layout>
              <IdeasPage />
            </Layout>
          } />
          
          <Route path="/tools" element={
            <Layout>
              <ToolsPage />
            </Layout>
          } />
          
          <Route path="/pricing" element={
            <Layout>
              <PricingPage />
            </Layout>
          } />
          
          <Route path="/news" element={
            <Layout>
              <div className="p-6">
                <h1 className="text-3xl font-bold mb-4">Market News</h1>
                <p className="text-muted-foreground">Coming soon...</p>
              </div>
            </Layout>
          } />
          
          <Route path="/watchlist" element={
            <Layout>
              <div className="p-6">
                <h1 className="text-3xl font-bold mb-4">My Watchlist</h1>
                <p className="text-muted-foreground">Coming soon...</p>
              </div>
            </Layout>
          } />
          
          <Route path="/settings" element={
            <Layout>
              <div className="p-6">
                <h1 className="text-3xl font-bold mb-4">Settings</h1>
                <p className="text-muted-foreground">Coming soon...</p>
              </div>
            </Layout>
          } />
          
          <Route path="/profile" element={
            <Layout>
              <div className="p-6">
                <h1 className="text-3xl font-bold mb-4">Profile</h1>
                <p className="text-muted-foreground">Coming soon...</p>
              </div>
            </Layout>
          } />

          {/* Catch all route */}
          <Route path="*" element={
            <Layout>
              <div className="p-6 text-center">
                <h1 className="text-3xl font-bold mb-4">404 - Page Not Found</h1>
                <p className="text-muted-foreground">The page you're looking for doesn't exist.</p>
              </div>
            </Layout>
          } />
        </Routes>
        
        <Toaster />
      </BrowserRouter>
    </div>
  );
}

export default App;