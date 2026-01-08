import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Container,
  Grid,
  Typography,
  Box,
  CircularProgress,
} from '@mui/material';
import ProductCard from '../../components/common/ProductCard';
import api from '../../utils/api';

const Home = () => {
  const [searchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [popularProducts, setPopularProducts] = useState([]);

  useEffect(() => {
    fetchProducts();
    fetchPopularProducts();
  }, [searchParams]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const categoryId = searchParams.get('category');
      const search = searchParams.get('search');
      
      const params = new URLSearchParams();
      if (categoryId) params.append('category_id', categoryId);
      if (search) params.append('search', search);

      const response = await api.get(`/products?${params.toString()}`);
      setProducts(response.data.products || []);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchPopularProducts = async () => {
    try {
      const response = await api.get('/products?limit=8');
      setPopularProducts(response.data.products?.slice(0, 8) || []);
    } catch (error) {
      console.error('Error fetching popular products:', error);
    }
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="50vh">
        <CircularProgress />
      </Box>
    );
  }

  const displayProducts = products.length > 0 ? products : popularProducts;
  const showTitle = products.length > 0 && (searchParams.get('category') || searchParams.get('search'));

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {showTitle && (
        <Typography variant="h4" gutterBottom>
          {searchParams.get('search') ? `Search Results: ${searchParams.get('search')}` : 'Products'}
        </Typography>
      )}
      
      {!showTitle && (
        <Typography variant="h4" gutterBottom>
          Most Popular Products
        </Typography>
      )}

      <Grid container spacing={3}>
        {displayProducts.map((product) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={product.id}>
            <ProductCard product={product} />
          </Grid>
        ))}
      </Grid>

      {displayProducts.length === 0 && (
        <Box textAlign="center" py={8}>
          <Typography variant="h6" color="text.secondary">
            No products found
          </Typography>
        </Box>
      )}
    </Container>
  );
};

export default Home;

