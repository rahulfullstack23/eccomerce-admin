import React from 'react';
import {createRoot} from 'react-dom/client';
import {BrowserRouter} from 'react-router-dom';
import {AdminProvider} from './context/AdminContext';
import App from './App';
import './style.css';
createRoot(document.getElementById('root')).render(<BrowserRouter><AdminProvider><App/></AdminProvider></BrowserRouter>);
