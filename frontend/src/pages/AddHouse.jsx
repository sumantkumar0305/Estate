import React, { useState } from "react";
import {
  TextField, Button, Paper, Typography, Box
} from "@mui/material";
import Layout from "../components/Layout";
import API from "../api/api";
import { useNavigate } from "react-router-dom";

const AddHouse = () => {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    house_no: "",
    type: "",
    location: "",
    category: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    await API.post("/houses", form);
    navigate("/admin/houses");
  };

  return (
    <Layout role="admin">

      <Paper sx={{ p: 4, maxWidth: 500, margin: "auto" }}>

        <Typography variant="h5" mb={3}>
          Add New House
        </Typography>

        <TextField
          fullWidth label="House Number"
          name="house_no"
          onChange={handleChange}
          sx={{ mb: 2 }}
        />

        <TextField
          fullWidth label="Type"
          name="type"
          onChange={handleChange}
          sx={{ mb: 2 }}
        />

        <TextField
          fullWidth label="Location"
          name="location"
          onChange={handleChange}
          sx={{ mb: 2 }}
        />

        <TextField
          fullWidth label="Category"
          name="category"
          onChange={handleChange}
          sx={{ mb: 3 }}
        />

        <Button variant="contained" onClick={handleSubmit}>
          Create House
        </Button>

      </Paper>

    </Layout>
  );
};

export default AddHouse;
