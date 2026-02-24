import React, { useState } from "react";
import {
  Box,
  Typography,
  Paper,
  Grid,
  TextField,
  Button,
  Alert,
} from "@mui/material";
import Layout from "../components/Layout";

const PdfOfferAllotmentForm = () => {
  const [form, setForm] = useState({
    letterNo: "",
    date: "",
    candidateName: "",
    addressLine1: "",
    addressLine2: "",
    priorityPeriod: "",
    projectEndDate: "",
    houseNo: "",
    type: "",
    location: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Example place for API call to generate the official PDF letter
    // await API.post("/pdf/offer-of-allotment", form)
    setSubmitted(true);
  };

  return (
    <Layout role="admin">
      <Paper
        sx={{
          p: 4,
          maxWidth: 900,
          mx: "auto",
          boxShadow: "0 24px 60px rgba(15,23,42,0.18)",
        }}
      >
        <Typography
          variant="h5"
          align="center"
          fontWeight={800}
          sx={{ mb: 0.5, textTransform: "uppercase" }}
        >
          Jawaharlal Nehru University
        </Typography>
        <Typography align="center" sx={{ fontWeight: 500, mb: 0.5 }}>
          New Delhi – 110067
        </Typography>
        <Typography align="center" sx={{ fontWeight: 600, mb: 3 }}>
          Estate Branch – Offer of Allotment of PDF Hostel (MHN / SRU)
        </Typography>

        {submitted && (
          <Alert
            severity="success"
            sx={{ mb: 3 }}
            onClose={() => setSubmitted(false)}
          >
            Offer details saved. You can now generate and send the official letter.
          </Alert>
        )}

        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{ display: "flex", flexDirection: "column", gap: 3 }}
        >
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="F. No. Estate/..."
                name="letterNo"
                value={form.letterNo}
                onChange={handleChange}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                type="date"
                label="Date"
                name="date"
                value={form.date}
                onChange={handleChange}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
          </Grid>

          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Name (PDF Fellow)"
                name="candidateName"
                value={form.candidateName}
                onChange={handleChange}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Priority List Period"
                name="priorityPeriod"
                value={form.priorityPeriod}
                onChange={handleChange}
                helperText="e.g. Jan–Jun 2026"
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Address Line 1"
                name="addressLine1"
                value={form.addressLine1}
                onChange={handleChange}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Address Line 2"
                name="addressLine2"
                value={form.addressLine2}
                onChange={handleChange}
              />
            </Grid>
          </Grid>

          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                type="date"
                label="Tenure upto (Project / Fellowship)"
                name="projectEndDate"
                value={form.projectEndDate}
                onChange={handleChange}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
          </Grid>

          <Grid container spacing={2}>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                label="House No."
                name="houseNo"
                value={form.houseNo}
                onChange={handleChange}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                label="Type"
                name="type"
                value={form.type}
                onChange={handleChange}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                label="Location"
                name="location"
                value={form.location}
                onChange={handleChange}
              />
            </Grid>
          </Grid>

          <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
            <Button type="submit" variant="contained" color="secondary">
              Save & continue
            </Button>
          </Box>
        </Box>
      </Paper>
    </Layout>
  );
};

export default PdfOfferAllotmentForm;

