import React, { useState } from 'react';
import { register } from '../services/auth';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';

const Register: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('user');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await register({ username, password, role });
      // Redirect or notify
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <TextField label="Username" value={username} onChange={e => setUsername(e.target.value)} />
      <TextField label="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
      <TextField label="Role" value={role} onChange={e => setRole(e.target.value)} />
      <Button type="submit">Register</Button>
    </form>
  );
};

export default Register;