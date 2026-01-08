import React from 'react';
import { Container, Typography, Paper, Box } from '@mui/material';

const Settings = () => {
  return (
    <Container maxWidth="lg">
      <Typography variant="h4" gutterBottom>
        Settings
      </Typography>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>
          Application Settings
        </Typography>
        <Box>
          <Typography variant="body1" color="text.secondary">
            Settings page coming soon...
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
};

export default Settings;

