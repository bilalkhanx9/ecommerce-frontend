import React, { useState } from 'react';
import { Box, Button, Typography, Paper } from '@mui/material';
import { CloudUpload } from '@mui/icons-material';
import { toast } from 'react-toastify';
import api from '../../utils/api';

const ImageUpload = ({ productId, onUploadComplete }) => {
  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragging(true);
  };

  const handleDragLeave = () => {
    setDragging(false);
  };

  const handleDrop = async (e) => {
    e.preventDefault();
    setDragging(false);
    const files = Array.from(e.dataTransfer.files);
    await uploadFiles(files);
  };

  const handleFileSelect = async (e) => {
    const files = Array.from(e.target.files);
    await uploadFiles(files);
  };

  const uploadFiles = async (files) => {
    const imageFiles = files.filter((file) =>
      file.type.startsWith('image/')
    );

    if (imageFiles.length === 0) {
      toast.error('Please select image files only');
      return;
    }

    try {
      setUploading(true);
      for (const file of imageFiles) {
        const formData = new FormData();
        formData.append('image', file);
        formData.append('isPrimary', 'false');

        await api.post(`/admin/products/${productId}/images`, formData, {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        });
      }
      toast.success('Images uploaded successfully');
      if (onUploadComplete) {
        onUploadComplete();
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to upload images');
    } finally {
      setUploading(false);
    }
  };

  return (
    <Box>
      <Paper
        sx={{
          p: 4,
          border: 2,
          borderColor: dragging ? 'primary.main' : 'grey.300',
          borderStyle: 'dashed',
          textAlign: 'center',
          cursor: 'pointer',
          backgroundColor: dragging ? 'action.hover' : 'background.paper',
        }}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => document.getElementById('file-input').click()}
      >
        <CloudUpload sx={{ fontSize: 48, color: 'text.secondary', mb: 2 }} />
        <Typography variant="h6" gutterBottom>
          Drag & drop images here or click to select
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Supports: JPG, PNG, GIF, WEBP
        </Typography>
        <input
          id="file-input"
          type="file"
          multiple
          accept="image/*"
          style={{ display: 'none' }}
          onChange={handleFileSelect}
          disabled={uploading}
        />
      </Paper>
      {uploading && (
        <Typography variant="body2" color="primary" sx={{ mt: 2, textAlign: 'center' }}>
          Uploading...
        </Typography>
      )}
    </Box>
  );
};

export default ImageUpload;

