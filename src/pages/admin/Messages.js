import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  CircularProgress,
  Chip,
} from '@mui/material';
import { toast } from 'react-toastify';
import api from '../../utils/api';

const Messages = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [reply, setReply] = useState('');

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    try {
      setLoading(true);
      const response = await api.get('/admin/messages/all');
      setMessages(response.data.messages || []);
    } catch (error) {
      toast.error('Failed to fetch messages');
    } finally {
      setLoading(false);
    }
  };

  const handleReply = async () => {
    try {
      await api.post(`/admin/messages/${selectedMessage.id}/reply`, { reply });
      toast.success('Reply sent successfully');
      setDialogOpen(false);
      setReply('');
      fetchMessages();
    } catch (error) {
      toast.error('Failed to send reply');
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'new':
        return 'error';
      case 'read':
        return 'warning';
      case 'replied':
        return 'success';
      default:
        return 'default';
    }
  };

  return (
    <Container maxWidth="xl">
      <Typography variant="h4" gutterBottom>
        Customer Messages
      </Typography>

      {loading ? (
        <Box display="flex" justifyContent="center" p={4}>
          <CircularProgress />
        </Box>
      ) : (
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Subject</TableCell>
                <TableCell>Customer</TableCell>
                <TableCell>Message</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {messages.map((message) => (
                <TableRow key={message.id}>
                  <TableCell>{message.subject}</TableCell>
                  <TableCell>{message.user_email}</TableCell>
                  <TableCell>{message.message.substring(0, 50)}...</TableCell>
                  <TableCell>
                    <Chip
                      label={message.status.toUpperCase()}
                      color={getStatusColor(message.status)}
                      size="small"
                    />
                  </TableCell>
                  <TableCell>
                    <Button
                      size="small"
                      onClick={() => {
                        setSelectedMessage(message);
                        setReply('');
                        setDialogOpen(true);
                      }}
                    >
                      View & Reply
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>Message Details</DialogTitle>
        <DialogContent>
          {selectedMessage && (
            <Box>
              <Typography variant="body2" gutterBottom>
                <strong>From:</strong> {selectedMessage.user_email}
              </Typography>
              <Typography variant="body2" gutterBottom>
                <strong>Subject:</strong> {selectedMessage.subject}
              </Typography>
              <Typography variant="body2" sx={{ mb: 2 }}>
                <strong>Message:</strong> {selectedMessage.message}
              </Typography>
              {selectedMessage.reply && (
                <Typography variant="body2" sx={{ mb: 2, p: 2, bgcolor: 'grey.100' }}>
                  <strong>Previous Reply:</strong> {selectedMessage.reply}
                </Typography>
              )}
              <TextField
                fullWidth
                label="Reply"
                multiline
                rows={4}
                value={reply}
                onChange={(e) => setReply(e.target.value)}
                margin="normal"
              />
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleReply} disabled={!reply.trim()}>
            Send Reply
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default Messages;

