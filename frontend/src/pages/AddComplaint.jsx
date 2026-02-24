import React, { useState } from "react";
import { Container, Paper, TextField, Button, Typography, Box } from "@mui/material";
import API from "../api/api";
import { useNavigate } from "react-router-dom";

const AddComplaint = () => {
  const navigate = useNavigate();
  const userId = localStorage.getItem("userId");

  const [form, setForm] = useState({
    title: "",
    description: "",
    status: "pending",
  });

  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSubmitting(true);
      await API.post("/complaints", {
        ...form,
        user_id: userId,
      });
      alert("Complaint added successfully");
      navigate("/faculty");
    } catch (err) {
      console.error(err);
      alert("Error adding complaint");
    } finally {
      setSubmitting(false);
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
          New Maintenance Complaint
        </Typography>
        <Typography variant="body2" color="text.secondary" mb={3}>
          Describe the issue clearly so the Estate Branch can respond quickly.
        </Typography>

        <Box component="form" onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="Title"
            name="title"
            margin="normal"
            value={form.title}
            onChange={handleChange}
          />

          <TextField
            fullWidth
            multiline
            rows={4}
            label="Description"
            name="description"
            margin="normal"
            value={form.description}
            onChange={handleChange}
          />

          <Button
            type="submit"
            variant="contained"
            fullWidth
            sx={{ mt: 3 }}
            disabled={submitting}
          >
            {submitting ? "Submitting..." : "Submit Complaint"}
          </Button>
        </Box>
      </Paper>
    </Container>
  );
};

export default AddComplaint;
