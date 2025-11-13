import React, { useState } from 'react';
import { login } from '../services/auth';
import { useNavigate, Link } from 'react-router-dom';

export default function Login(){
  const [email,setEmail]=useState(''), [password,setPassword]=useState('');
  const nav = useNavigate();

  const handle = async () => {
    try {
      const res = await login({ email, password });
      localStorage.setItem('ct_token', res.token);
      nav('/');
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    }
  };

  return (
    <div>
      <h2>Login</h2>
      <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
      <input placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} type="password" />
      <button onClick={handle}>Login</button>
      <p>Or <Link to='/signup'>Signup</Link></p>
    </div>
  );
}
