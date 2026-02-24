import React, { useState } from "react";
import {
  Box,
  Typography,
  Paper,
  Grid,
  TextField,
  FormGroup,
  FormControlLabel,
  Checkbox,
  Button,
  Alert,
} from "@mui/material";
import Layout from "../components/Layout";

const PdfUndertakingsForm = () => {
  const [form, setForm] = useState({
    name: "",
    designation: "",
    sonOf: "",
    address: "",
    venue: "",
    functionType: "",
    date: "",
    agreeTiming: true,
    agreeVolume: true,
    agreeSafety: true,
    agreeBehaviour: true,
    agreeCleanliness: true,
    agreeLicence: true,
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Example: send to backend for PDF generation
    // await API.post("/pdf/undertaking-venue", form)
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
          Estate Branch – Undertaking (Venue / Accommodation)
        </Typography>

        {submitted && (
          <Alert
            severity="success"
            sx={{ mb: 3 }}
            onClose={() => setSubmitted(false)}
          >
            Undertaking recorded. You can now generate the official undertaking format.
          </Alert>
        )}

        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{ display: "flex", flexDirection: "column", gap: 3 }}
        >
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
                label="S/o / D/o / W/o"
                name="sonOf"
                value={form.sonOf}
                onChange={handleChange}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="School / Centre / Deptt. / Residence"
                name="address"
                value={form.address}
                onChange={handleChange}
              />
            </Grid>
          </Grid>

          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Venue"
                name="venue"
                value={form.venue}
                onChange={handleChange}
                helperText="e.g. JNU Community Centre, Lawn near ..."
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Function (Marriage / Cultural / Other)"
                name="functionType"
                value={form.functionType}
                onChange={handleChange}
              />
            </Grid>
          </Grid>

          <TextField
            type="date"
            label="Date of Function"
            name="date"
            value={form.date}
            onChange={handleChange}
            InputLabelProps={{ shrink: true }}
            sx={{ maxWidth: 260 }}
          />

          <Box>
            <Typography variant="subtitle2" sx={{ mb: 1 }}>
              I undertake the following (as per JNU Estate Undertaking):
            </Typography>
            <FormGroup>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={form.agreeTiming}
                    onChange={handleChange}
                    name="agreeTiming"
                  />
                }
                label="I will strictly follow the timing permitted by the University / State Govt. for use of loudspeakers and functions."
              />
              <FormControlLabel
                control={
                  <Checkbox
                    checked={form.agreeVolume}
                    onChange={handleChange}
                    name="agreeVolume"
                  />
                }
                label="Use of mike / audio / DJ etc. will be at low, permissible volume and only upto the permitted time."
              />
              <FormControlLabel
                control={
                  <Checkbox
                    checked={form.agreeSafety}
                    onChange={handleChange}
                    name="agreeSafety"
                  />
                }
                label="I will be responsible for any damage / loss to life or property caused by fire, electrical failure or any related incident."
              />
              <FormControlLabel
                control={
                  <Checkbox
                    checked={form.agreeBehaviour}
                    onChange={handleChange}
                    name="agreeBehaviour"
                  />
                }
                label="I will be responsible for misbehaviour of any guest / invitee with University staff or residents."
              />
              <FormControlLabel
                control={
                  <Checkbox
                    checked={form.agreeCleanliness}
                    onChange={handleChange}
                    name="agreeCleanliness"
                  />
                }
                label="I will ensure the venue is kept neat and clean after the function."
              />
              <FormControlLabel
                control={
                  <Checkbox
                    checked={form.agreeLicence}
                    onChange={handleChange}
                    name="agreeLicence"
                  />
                }
                label="If a tent is used, I will use a licensed tent owner and obtain required fire safety clearance in advance."
              />
            </FormGroup>
          </Box>

          <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 1 }}>
            <Button type="submit" variant="contained" color="secondary">
              Save undertaking
            </Button>
          </Box>
        </Box>
      </Paper>
    </Layout>
  );
};

export default PdfUndertakingsForm;

