import React, { useState } from "react";
import {
  Box,
  Typography,
  Paper,
  Grid,
  TextField,
  FormControlLabel,
  RadioGroup,
  Radio,
  Button,
  Alert,
} from "@mui/material";
import Layout from "../components/Layout";

const PdfHostelAcceptanceForm = () => {
  const [form, setForm] = useState({
    letterNo: "",
    letterDate: "",
    choice: "accept",
    houseNo: "",
    type: "",
    location: "",
    name: "",
    designation: "",
    department: "",
    date: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you can POST this data to your backend to generate a PDF
    // e.g. await API.post("/pdf/hostel-acceptance", form)
    setSubmitted(true);
  };

  return (
    <Layout role="faculty">
      <Paper
        sx={{
          p: 4,
          maxWidth: 900,
          mx: "auto",
          boxShadow: "0 24px 60px rgba(15,23,42,0.22)",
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
          Estate Branch – PDF Hostel Acceptance
        </Typography>

        {submitted && (
          <Alert
            severity="success"
            sx={{ mb: 3 }}
            onClose={() => setSubmitted(false)}
          >
            Data captured successfully. You can now use this data to generate the PDF letter.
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
                label="Letter No. Estate/..."
                name="letterNo"
                value={form.letterNo}
                onChange={handleChange}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                type="date"
                label="Letter Date"
                name="letterDate"
                value={form.letterDate}
                onChange={handleChange}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
          </Grid>

          <Box>
            <Typography variant="subtitle2" sx={{ mb: 1 }}>
              I hereby:
            </Typography>
            <RadioGroup
              row
              name="choice"
              value={form.choice}
              onChange={handleChange}
            >
              <FormControlLabel
                value="unable"
                control={<Radio />}
                label="am unable to accept the allotment"
              />
              <FormControlLabel
                value="accept"
                control={<Radio />}
                label="accept the allotment"
              />
            </RadioGroup>
          </Box>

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

          <Grid container spacing={2}>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                label="Name"
                name="name"
                value={form.name}
                onChange={handleChange}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                label="Designation"
                name="designation"
                value={form.designation}
                onChange={handleChange}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                label="Department / School / Centre"
                name="department"
                value={form.department}
                onChange={handleChange}
              />
            </Grid>
          </Grid>

          <Box sx={{ display: "flex", justifyContent: "space-between", mt: 1 }}>
            <TextField
              type="date"
              label="Date"
              name="date"
              value={form.date}
              onChange={handleChange}
              InputLabelProps={{ shrink: true }}
            />
            <Box sx={{ textAlign: "right" }}>
              <Typography variant="caption" color="text.secondary">
                Signature of PDF Fellow
              </Typography>
              <Box
                sx={{
                  borderBottom: "1px solid #cbd5f5",
                  width: 240,
                  mt: 1,
                }}
              />
            </Box>
          </Box>

          <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 1 }}>
            <Button type="submit" variant="contained" color="secondary">
              Save details
            </Button>
          </Box>
        </Box>
      </Paper>
    </Layout>
  );
};

export default PdfHostelAcceptanceForm;

