import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';
import EventPage from './components/EventPage';
import CreateEvent from './components/CreateEvent';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path='/' element={<EventPage />} />
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />
        <Route path='/dashboard' element={<Dashboard />} />
        <Route path='/event/:id' element={<EventPage />} />
        <Route path='/create-event' element={<CreateEvent />} />
      </Routes>
    </Router>
  );
}

export default App;