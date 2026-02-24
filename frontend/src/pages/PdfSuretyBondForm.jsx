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

const PdfSuretyBondForm = () => {
  const [form, setForm] = useState({
    suretyName: "",
    suretyDesignation: "",
    suretyDept: "",
    retiredEmployeeName: "",
    retiredEmployeeDesignation: "",
    retiredEmployeeDept: "",
    date: "",
    witness1Name: "",
    witness1Designation: "",
    witness1Dept: "",
    witness2Name: "",
    witness2Designation: "",
    witness2Dept: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Example: send to backend to create Surety Bond PDF
    // await API.post("/pdf/surety-bond", form)
    setSubmitted(true);
  };

  return (
    <Layout role="faculty">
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
          Estate Branch – Surety Bond (Post‑Retirement Accommodation)
        </Typography>

        {submitted && (
          <Alert
            severity="success"
            sx={{ mb: 3 }}
            onClose={() => setSubmitted(false)}
          >
            Surety information saved. You can now generate the official Surety Bond.
          </Alert>
        )}

        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{ display: "flex", flexDirection: "column", gap: 3 }}
        >
          <Typography variant="subtitle2">Surety (Serving Employee)</Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                label="Surety Name"
                name="suretyName"
                value={form.suretyName}
                onChange={handleChange}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                label="Designation"
                name="suretyDesignation"
                value={form.suretyDesignation}
                onChange={handleChange}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                label="School / Centre / Deptt."
                name="suretyDept"
                value={form.suretyDept}
                onChange={handleChange}
              />
            </Grid>
          </Grid>

          <Typography variant="subtitle2">
            Retired Employee (in whose favour accommodation is retained)
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                label="Name"
                name="retiredEmployeeName"
                value={form.retiredEmployeeName}
                onChange={handleChange}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                label="Designation at retirement"
                name="retiredEmployeeDesignation"
                value={form.retiredEmployeeDesignation}
                onChange={handleChange}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                label="School / Centre / Deptt."
                name="retiredEmployeeDept"
                value={form.retiredEmployeeDept}
                onChange={handleChange}
              />
            </Grid>
          </Grid>

          <TextField
            type="date"
            label="Date"
            name="date"
            value={form.date}
            onChange={handleChange}
            InputLabelProps={{ shrink: true }}
            sx={{ maxWidth: 260 }}
          />

          <Typography variant="subtitle2">Witnesses</Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                label="Witness 1 Name"
                name="witness1Name"
                value={form.witness1Name}
                onChange={handleChange}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                label="Witness 1 Designation"
                name="witness1Designation"
                value={form.witness1Designation}
                onChange={handleChange}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                label="Witness 1 School / Centre / Deptt."
                name="witness1Dept"
                value={form.witness1Dept}
                onChange={handleChange}
              />
            </Grid>

            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                label="Witness 2 Name"
                name="witness2Name"
                value={form.witness2Name}
                onChange={handleChange}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                label="Witness 2 Designation"
                name="witness2Designation"
                value={form.witness2Designation}
                onChange={handleChange}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                label="Witness 2 School / Centre / Deptt."
                name="witness2Dept"
                value={form.witness2Dept}
                onChange={handleChange}
              />
            </Grid>
          </Grid>

          <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 1 }}>
            <Button type="submit" variant="contained" color="secondary">
              Save surety bond
            </Button>
          </Box>
        </Box>
      </Paper>
    </Layout>
  );
};

export default PdfSuretyBondForm;

