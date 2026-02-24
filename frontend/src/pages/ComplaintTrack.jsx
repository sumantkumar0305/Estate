import React, { useState } from "react";
import {
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Box,
  Alert,
  Chip,
  Stack,
} from "@mui/material";
import API from "../api/api";

const ComplaintTrack = () => {
  const userId = localStorage.getItem("userId");
  const [complaintId, setComplaintId] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setResult(null);

    if (!complaintId) {
      setError("Please enter a complaint ID.");
      return;
    }

    try {
      setLoading(true);
      const res = await API.get(`/complaints/${complaintId}`);

      if (res.data.user_id && String(res.data.user_id) !== String(userId)) {
        setError("This complaint does not belong to your account.");
        return;
      }

      setResult(res.data);
    } catch (err) {
      console.error(err);
      setError("Complaint not found for this ID.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="sm" sx={{ py: 4 }}>
      <Paper
        sx={{
          p: 4,
          borderRadius: 4,
          boxShadow: "0 18px 40px rgba(15,23,42,0.25)",
        }}
      >
        <Typography variant="h5" fontWeight={700} mb={1}>
          Track Complaint Status
        </Typography>
        <Typography variant="body2" color="text.secondary" mb={3}>
          Enter the complaint ID provided after submission to view its latest
          status.
        </Typography>

        <Box component="form" onSubmit={handleSubmit} sx={{ mb: 3 }}>
          <TextField
            fullWidth
            label="Complaint ID"
            value={complaintId}
            onChange={(e) => setComplaintId(e.target.value)}
          />
          <Button
            type="submit"
            variant="contained"
            fullWidth
            sx={{ mt: 2 }}
            disabled={loading}
          >
            {loading ? "Checking..." : "Check Status"}
          </Button>
        </Box>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        {result && (
          <Box>
            <Typography variant="subtitle1" fontWeight={700} mb={1}>
              {result.title}
            </Typography>
            <Typography variant="body2" mb={1}>
              {result.description}
            </Typography>
            <Stack direction="row" spacing={2}>
              <Chip label={`Status: ${result.status}`} />
              {result.priority && <Chip label={`Priority: ${result.priority}`} />}
            </Stack>
          </Box>
        )}
      </Paper>
    </Container>
  );
};

export default ComplaintTrack;

