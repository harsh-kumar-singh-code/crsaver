import React, { useState, useEffect } from 'react';
import { auth } from './firebase';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import ResourceList from './components/ResourceList';
import './App.css';

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = () => {
    signOut(auth);
  };

  return (
    <div className="App">
      <header style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h1 style={{ fontSize: '2.5rem', color: '#2c3e50' }}>ClassSaver Portal</h1>
        <p style={{ color: '#7f8c8d' }}>Centralized hub for Assignments, Notes & Books</p>
      </header>

      {user ? (
        <div className="card" style={{ borderTop: '4px solid #3498db' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <span>Welcome, <b>Class Representative</b></span>
            <button onClick={handleLogout} style={{ width: '100px', background: '#e74c3c', padding: '8px' }}>Logout</button>
          </div>
          <Dashboard />
        </div>
      ) : (
        <div style={{ marginBottom: '40px' }}>
          <Login />
        </div>
      )}

      <hr style={{ border: '0', height: '1px', background: '#ddd', margin: '40px 0' }} />
      
      <ResourceList />
      
      <footer style={{ textAlign: 'center', marginTop: '50px', color: '#bdc3c7', fontSize: '14px' }}>
        © 2024 College Class Portal | Managed by CR
      </footer>
    </div>
  );
}

export default App;