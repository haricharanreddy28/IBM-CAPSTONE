import React from 'react';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import { AppBar, Toolbar, Typography, Button, Container } from '@mui/material';
import Home from './pages/Home.jsx';
import Login from './pages/Login.jsx';
import Signup from './pages/Signup.jsx';
import Profile from './pages/Profile.jsx';
import Doctors from './pages/Doctors.jsx';
import Appointments from './pages/Appointments.jsx';
import Reviews from './pages/Reviews.jsx';
import Screenshots from './pages/Screenshots.jsx';
import Admin from './pages/Admin.jsx';
import Account from './pages/Account.jsx';
import Logout from './pages/Logout.jsx';
import { AuthProvider, useAuth } from './context/AuthContext.jsx';

function NavBar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Little Lemon Healthcare
        </Typography>
        <Button color="inherit" component={Link} to="/">Home</Button>
        <Button color="inherit" component={Link} to="/doctors">Appointments</Button>
        <Button color="inherit" component={Link} to="/reviews">Reviews</Button>
        <Button color="inherit" component={Link} to="/account">Account</Button>
        <Button color="inherit" component={Link} to="/screenshots">Screenshots</Button>
        {user ? (
          <>
            <Button color="inherit" component={Link} to="/profile">Profile</Button>
            {user.role === 'admin' && <Button color="inherit" component={Link} to="/admin">Admin</Button>}
            <Button color="inherit" onClick={() => { logout(); navigate('/'); }}>Logout</Button>
          </>
        ) : (
          <>
            <Button color="inherit" component={Link} to="/signup">Sign Up</Button>
            <Button color="inherit" component={Link} to="/login">Log In</Button>
            <Button color="inherit" component={Link} to="/logout">Logout</Button>
          </>
        )}
      </Toolbar>
    </AppBar>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <NavBar />
      <Container sx={{ mt: 3, mb: 6 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/doctors" element={<Doctors />} />
          <Route path="/appointments" element={<Appointments />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route path="/screenshots" element={<Screenshots />} />
          <Route path="/account" element={<Account />} />
          <Route path="/logout" element={<Logout />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </Container>
    </AuthProvider>
  );
}

