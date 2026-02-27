/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation, useParams } from 'react-router-dom';
import Login from './components/Admin/Login';
import SetupWizard from './components/Admin/SetupWizard';
import Dashboard from './components/Admin/Dashboard';
import BookingPage from './components/Client/BookingPage';
import Footer from './components/Footer';
import { storageService } from './services/storageService';
import { AppData } from './types';
import { INITIAL_DATA } from './constants';

const App: React.FC = () => {
  const [data, setData] = useState<AppData>(INITIAL_DATA);
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('ea_auth_active') === 'true';
  });
  const [isLoading, setIsLoading] = useState(true);
  const location = useLocation();

  useEffect(() => {
    // Initial load
    const initLoad = async () => {
      const saved = await storageService.load();
      if (saved) {
        setData(saved);
      }

      // Smart Redirect for PWA: If at root and was previously on a booking page
      const isStandalone = window.matchMedia('(display-mode: standalone)').matches || (window.navigator as any).standalone;
      const lastBookingPath = localStorage.getItem('ea_last_booking_path');
      
      if (isStandalone && location.pathname === '/' && lastBookingPath) {
        window.location.hash = lastBookingPath;
      }

      setIsLoading(false);
    };
    initLoad();

    // Subscribe to real-time updates
    const unsubscribe = storageService.subscribe((newData) => {
      setData(newData);
    });

    return () => unsubscribe();
  }, []);

  const handleUpdateData = (newData: AppData) => {
    setData(newData);
    storageService.save(newData);
  };

  const handleLogin = () => {
    localStorage.setItem('ea_auth_active', 'true');
    setIsAuthenticated(true);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0A1E29] flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-[#00CFFF] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#0A1E29]">
      <main className="flex-grow">
        <Routes>
          {/* Root redirect: Admin first */}
          <Route 
            path="/" 
            element={
              isAuthenticated ? (
                <Navigate to="/admin/dashboard" replace />
              ) : (
                <Navigate to="/admin/login" replace />
              )
            } 
          />

          {/* Client Routes - Distinct and public */}
          <Route path="/booking/:slug" element={
            <BookingPageWrapper data={data} onUpdate={handleUpdateData} />
          } />
          
          {/* Admin Routes */}
          <Route 
            path="/admin/login" 
            element={
              isAuthenticated ? <Navigate to="/admin/dashboard" replace /> : <Login onLogin={handleLogin} />
            } 
          />
          
          <Route 
            path="/admin/setup" 
            element={
              isAuthenticated ? (
                <SetupWizard data={data} onUpdate={handleUpdateData} />
              ) : (
                <Navigate to="/admin/login" replace />
              )
            } 
          />
          
          <Route 
            path="/admin/dashboard" 
            element={
              isAuthenticated ? (
                data.isSetupComplete ? (
                  <Dashboard data={data} onUpdate={handleUpdateData} />
                ) : (
                  <Navigate to="/admin/setup" replace />
                )
              ) : (
                <Navigate to="/admin/login" replace />
              )
            } 
          />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      
      <Footer />
    </div>
  );
};

const BookingPageWrapper: React.FC<{ data: AppData; onUpdate: (data: AppData) => void }> = ({ data, onUpdate }) => {
  const { slug } = useParams();
  useEffect(() => {
    if (slug) {
      localStorage.setItem('ea_last_booking_path', `/booking/${slug}`);
    }
  }, [slug]);
  return <BookingPage data={data} onUpdate={onUpdate} />;
};

export default App;
