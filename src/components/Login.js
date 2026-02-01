import React, { useState } from 'react';
import { auth } from '../firebase';
import { signInWithEmailAndPassword } from 'firebase/auth';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setError(''); // Clear previous errors
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      console.log("Logged in as:", userCredential.user.email);
    } catch (err) {
      console.error("Firebase Auth Error Code:", err.code);
      console.error("Firebase Auth Error Message:", err.message);
      setError("❌ Error: " + err.message); // Isse hume exact error dikhega
    }
  };

  return (
    <div className="card" style={{ maxWidth: '400px', margin: '40px auto' }}>
      <h2 style={{ textAlign: 'center', color: '#38bdf8' }}>🔐 CR Login</h2>
      <form onSubmit={handleLogin}>
        <input 
          type="email" 
          placeholder="Admin Email" 
          value={email}
          onChange={(e) => setEmail(e.target.value)} 
          required 
        />
        <input 
          type="password" 
          placeholder="Password" 
          value={password}
          onChange={(e) => setPassword(e.target.value)} 
          required 
        />
        <button type="submit" style={{ marginTop: '10px' }}>Login to Dashboard</button>
      </form>
      {error && (
        <p style={{ 
          color: '#f87171', 
          textAlign: 'center', 
          fontSize: '12px', 
          marginTop: '15px',
          background: 'rgba(248, 113, 113, 0.1)',
          padding: '10px',
          borderRadius: '5px'
        }}>
          {error}
        </p>
      )}
    </div>
  );
};

export default Login;