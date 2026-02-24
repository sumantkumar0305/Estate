import React, { useState } from "react";
import {
  Container,
  Paper,
  Typography,
  TextField,
  MenuItem,
  Button,
  Box,
} from "@mui/material";
import API from "../api/api";

const FacultyResidenceRequest = () => {
  const userId = localStorage.getItem("userId");
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    house_type: "",
    family_size: "",
    preference_notes: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSubmitting(true);
      await API.post("/residence-requests", {
        ...form,
        user_id: userId,
      });
      alert("Residence request submitted to Estate Branch");
      setForm({
        house_type: "",
        family_size: "",
        preference_notes: "",
      });
    } catch (err) {
      console.error(err);
      alert("Error submitting request");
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
          Faculty Residence Request
        </Typography>
        <Typography variant="body2" color="text.secondary" mb={3}>
          Submit your requirement for University accommodation. The Estate
          Branch can use this information while processing allotments.
        </Typography>

        <Box component="form" onSubmit={handleSubmit}>
          <TextField
            select
            fullWidth
            label="Preferred House Type"
            name="house_type"
            value={form.house_type}
            onChange={handleChange}
            margin="normal"
          >
            <MenuItem value="Type I">Type I</MenuItem>
            <MenuItem value="Type II">Type II</MenuItem>
            <MenuItem value="Type III">Type III</MenuItem>
            <MenuItem value="Type IV">Type IV</MenuItem>
          </TextField>

          <TextField
            fullWidth
            label="Family Size"
            name="family_size"
            type="number"
            value={form.family_size}
            onChange={handleChange}
            margin="normal"
          />

          <TextField
            fullWidth
            multiline
            rows={3}
            label="Additional Information / Preference (optional)"
            name="preference_notes"
            value={form.preference_notes}
            onChange={handleChange}
            margin="normal"
          />

          <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{ mt: 3 }}
            disabled={submitting}
          >
            {submitting ? "Submitting..." : "Submit Request"}
          </Button>
        </Box>
      </Paper>
    </Container>
  );
};

export default FacultyResidenceRequest;

