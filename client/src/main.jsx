import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import App from './App';
import { AuthProvider } from './context/AuthContext';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <App />
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: '#2D3748',
              color: '#F7FAFC',
              borderRadius: '12px',
            },
            success: {
              iconTheme: { primary: '#48BB78', secondary: '#F7FAFC' },
            },
            error: {
              iconTheme: { primary: '#FC8181', secondary: '#F7FAFC' },
            },
          }}
        />
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);