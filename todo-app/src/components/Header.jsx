import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import { useAuth } from '../context/AuthContext';
import AppRegistrationIcon from '@mui/icons-material/AppRegistration';

const Header = () => {
    const { user, logout } = useAuth();

    return (
        <AppBar
            position="static"
            sx={{
                background: 'linear-gradient(90deg, #673ab7 0%, #512da8 100%)',
                boxShadow: '0 4px 12px 0 rgba(0,0,0,0.2)',
            }}
        >
            <Toolbar>
                <AppRegistrationIcon sx={{ mr: 2, fontSize: '2.5rem' }} />
                <Typography variant="h5" component="div" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
                    TodoAPP
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Typography sx={{ mr: 2 }}>
                        Hola, {user.name}
                    </Typography>
                    <Button
                        variant="contained"
                        onClick={logout}
                        sx={{
                            backgroundColor: '#ff4081',
                            '&:hover': { backgroundColor: '#f50057' },
                            borderRadius: '20px',
                            fontWeight: 'bold',
                        }}
                    >
                        Cerrar Sesión
                    </Button>
                </Box>
            </Toolbar>
        </AppBar>
    );
};

export default Header;