import React, { useState } from "react";
import {
  Container,
  TextField,
  Button,
  Typography,
  MenuItem,
  Paper,
} from "@mui/material";
import api from "../api/api";

const ComplaintCreate = () => {
  const [form, setForm] = useState({
    title: "",
    description: "",
    priority: "medium",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      await api.post("/complaints", form);
      alert("Complaint submitted");
    } catch (err) {
      alert("Error submitting complaint");
    }
  };

  return (
    <Container maxWidth="sm">
      <Paper sx={{ p: 4, mt: 4 }}>
        <Typography variant="h5" mb={2}>
          Create Complaint
        </Typography>

        <TextField
          fullWidth
          label="Title"
          name="title"
          margin="normal"
          onChange={handleChange}
        />

        <TextField
          fullWidth
          multiline
          rows={4}
          label="Description"
          name="description"
          margin="normal"
          onChange={handleChange}
        />

        <TextField
          select
          fullWidth
          label="Priority"
          name="priority"
          value={form.priority}
          margin="normal"
          onChange={handleChange}
        >
          <MenuItem value="low">Low</MenuItem>
          <MenuItem value="medium">Medium</MenuItem>
          <MenuItem value="high">High</MenuItem>
        </TextField>

        <Button
          variant="contained"
          fullWidth
          sx={{ mt: 2 }}
          onClick={handleSubmit}
        >
          Submit
        </Button>
      </Paper>
    </Container>
  );
};

export default ComplaintCreate;
