import React from 'react';
import { Box, Typography, Link } from '@mui/material';
import TwitterIcon from '@mui/icons-material/Twitter';
import GitHubIcon from '@mui/icons-material/GitHub';

const Footer = () => {
    return (
        <Box
            component="footer"
            sx={{
                py: 3,
                px: 2,
                mt: 'auto',
                backgroundColor: '#311b92',
                color: 'white',
                textAlign: 'center',
            }}
        >
            <Typography variant="body1">
                TodoAPP &copy; {new Date().getFullYear()} - Creado con ❤️
            </Typography>
            <Box sx={{ mt: 1 }}>
                <Link href="#" color="inherit" sx={{ mx: 1 }}>
                    <TwitterIcon />
                </Link>
                <Link href="#" color="inherit" sx={{ mx: 1 }}>
                    <GitHubIcon />
                </Link>
            </Box>
        </Box>
    );
};

export default Footer;