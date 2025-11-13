import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate, Link } from 'react-router-dom';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import AddFood from './pages/AddFood';
import LogFood from './pages/LogFood';
import './styles.css';

function App() {
  const token = localStorage.getItem('ct_token'); // JWT token

  return (
    <BrowserRouter>
      <nav style={{ padding: 12, borderBottom: '1px solid #ddd' }}>
        <Link to='/' style={{ marginRight: 12 }}>Dashboard</Link>
        <Link to='/add-food' style={{ marginRight: 12 }}>Add Food</Link>
        <Link to='/log-food' style={{ marginRight: 12 }}>Log Food</Link>
        <Link to='/login'>Login</Link>
        <Link to='/signup' style={{ marginLeft: 12 }}>Signup</Link>
      </nav>

      <Routes>
        {/* Redirect / to /login if not logged in */}
        <Route path='/' element={token ? <Dashboard /> : <Navigate to='/login' />} />
        <Route path='/add-food' element={token ? <AddFood /> : <Navigate to='/login' />} />
        <Route path='/log-food' element={token ? <LogFood /> : <Navigate to='/login' />} />
        <Route path='/login' element={<Login />} />
        <Route path='/signup' element={<Signup />} />
      </Routes>
    </BrowserRouter>
  );
}

createRoot(document.getElementById('root')).render(<App />);
