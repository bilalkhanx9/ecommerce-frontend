import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Container,
  Grid,
  Typography,
  Box,
  Button,
  TextField,
  CircularProgress,
  ImageList,
  ImageListItem,
  Paper,
} from '@mui/material';
import { Add, Remove } from '@mui/icons-material';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { toast } from 'react-toastify';
import api from '../../utils/api';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/products/${id}`);
      setProduct(response.data.product);
    } catch (error) {
      toast.error('Product not found');
      navigate('/');
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      toast.error('Please login to add items to cart');
      navigate('/login');
      return;
    }

    const result = await addToCart(product.id, quantity);
    if (result.success) {
      toast.success('Product added to cart');
    } else {
      toast.error(result.error || 'Failed to add to cart');
    }
  };

  const handleQuantityChange = (delta) => {
    const newQuantity = Math.max(1, Math.min(product.stock, quantity + delta));
    setQuantity(newQuantity);
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="50vh">
        <CircularProgress />
      </Box>
    );
  }

  if (!product) return null;

  const images = product.images || [];
  const mainImage = images.find(img => img.is_primary) || images[0] || { image_url: '/placeholder-image.jpg' };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Grid container spacing={4}>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2 }}>
            <Box sx={{ mb: 2 }}>
              <img
                src={mainImage.image_url}
                alt={product.name}
                style={{ width: '100%', height: '400px', objectFit: 'contain' }}
              />
            </Box>
            {images.length > 1 && (
              <ImageList cols={4} rowHeight={100}>
                {images.map((image) => (
                  <ImageListItem key={image.id}>
                    <img
                      src={image.image_url}
                      alt={product.name}
                      loading="lazy"
                      style={{ cursor: 'pointer' }}
                      onClick={() => setProduct({ ...product, selectedImage: image })}
                    />
                  </ImageListItem>
                ))}
              </ImageList>
            )}
          </Paper>
        </Grid>
        <Grid item xs={12} md={6}>
          <Typography variant="h4" gutterBottom>
            {product.name}
          </Typography>
          <Typography variant="h5" color="primary" gutterBottom>
            ${parseFloat(product.price).toFixed(2)}
          </Typography>
          <Typography variant="body1" paragraph sx={{ mt: 2 }}>
            {product.description}
          </Typography>
          <Typography variant="body2" color="text.secondary" gutterBottom>
            Stock: {product.stock} available
          </Typography>
          <Typography variant="body2" color="text.secondary" gutterBottom>
            Category: {product.category_name}
          </Typography>

          <Box sx={{ mt: 3, display: 'flex', alignItems: 'center', gap: 2 }}>
            <Typography variant="body1">Quantity:</Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Button
                variant="outlined"
                size="small"
                onClick={() => handleQuantityChange(-1)}
                disabled={quantity <= 1}
              >
                <Remove />
              </Button>
              <TextField
                type="number"
                value={quantity}
                onChange={(e) => {
                  const val = Math.max(1, Math.min(product.stock, parseInt(e.target.value) || 1));
                  setQuantity(val);
                }}
                inputProps={{ min: 1, max: product.stock }}
                sx={{ width: 80 }}
                size="small"
              />
              <Button
                variant="outlined"
                size="small"
                onClick={() => handleQuantityChange(1)}
                disabled={quantity >= product.stock}
              >
                <Add />
              </Button>
            </Box>
          </Box>

          <Box sx={{ mt: 3, display: 'flex', gap: 2 }}>
            <Button
              variant="contained"
              size="large"
              onClick={handleAddToCart}
              disabled={product.stock === 0}
            >
              Add to Cart
            </Button>
            <Button
              variant="outlined"
              size="large"
              disabled={product.stock === 0}
            >
              Buy Now
            </Button>
          </Box>
        </Grid>
      </Grid>
    </Container>
  );
};

export default ProductDetail;

