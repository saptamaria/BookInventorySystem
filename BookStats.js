import React from 'react';
import { Box, Paper, Typography, Grid } from '@mui/material';
import InventoryIcon from '@mui/icons-material/Inventory';
import WarningIcon from '@mui/icons-material/Warning';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';

const BookStats = ({ books }) => {
  const totalBooks = books.length;
  const outOfStockBooks = books.filter(book => book.stock === 0).length;
  const totalValue = books.reduce((sum, book) => sum + (book.price * book.stock), 0);

  const StatCard = ({ icon, label, value, color }) => (
    <Paper 
      elevation={3} 
      sx={{ 
        p: 3, 
        textAlign: 'center',
        background: `linear-gradient(135deg, ${color}15 0%, ${color}05 100%)`,
        borderLeft: `4px solid ${color}`
      }}
    >
      <Box display="flex" alignItems="center" justifyContent="center" mb={1}>
        {icon}
      </Box>
      <Typography variant="h4" fontWeight="bold" color={color}>
        {value}
      </Typography>
      <Typography variant="body2" color="text.secondary" mt={1}>
        {label}
      </Typography>
    </Paper>
  );

  return (
    <Grid container spacing={3} sx={{ mb: 3 }}>
      <Grid item xs={12} md={4}>
        <StatCard
          icon={<InventoryIcon sx={{ fontSize: 40, color: '#1976d2' }} />}
          label="Total Books"
          value={totalBooks}
          color="#1976d2"
        />
      </Grid>
      <Grid item xs={12} md={4}>
        <StatCard
          icon={<WarningIcon sx={{ fontSize: 40, color: '#d32f2f' }} />}
          label="Out of Stock"
          value={outOfStockBooks}
          color="#d32f2f"
        />
      </Grid>
      <Grid item xs={12} md={4}>
        <StatCard
          icon={<AttachMoneyIcon sx={{ fontSize: 40, color: '#2e7d32' }} />}
          label="Total Inventory Value"
          value={`$${totalValue.toFixed(2)}`}
          color="#2e7d32"
        />
      </Grid>
    </Grid>
  );
};

export default BookStats;
