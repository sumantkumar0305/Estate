import React, { useEffect, useState } from "react";
import {
  Box,
  Paper,
  TextField,
  Button,
  Typography
} from "@mui/material";

import API from "../api/api";

const FacultyProfile = () => {

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: ""
  });

  // Load profile when page opens
  const loadProfile = async () => {
    try {
      const res = await API.get("/faculty/me");

      setForm(res.data);

      console.log(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadProfile();
  }, []);


  const handleUpdate = async () => {
    try {

      await API.put("/faculty/update", {
        name: form.name,
        phone: form.phone,
        address: form.address
      });

      alert("Profile Updated");

    } catch (err) {
      console.error(err);
    }
  };


  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        mt: 5
      }}
    >
      <Paper sx={{ p: 4, width: 400 }} elevation={4}>

        <Typography variant="h5" mb={2}>
          Faculty Profile
        </Typography>

        <TextField
          fullWidth
          label="Name"
          margin="normal"
          value={form.name}
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
        />

        <TextField
          fullWidth
          label="Email"
          margin="normal"
          value={form.email}
          disabled
        />

        <TextField
          fullWidth
          label="Phone"
          margin="normal"
          value={form.phone || ""}
          onChange={(e) =>
            setForm({ ...form, phone: e.target.value })
          }
        />

        <TextField
          fullWidth
          label="Address"
          margin="normal"
          multiline
          rows={3}
          value={form.address || ""}
          onChange={(e) =>
            setForm({ ...form, address: e.target.value })
          }
        />

        <Button
          variant="contained"
          fullWidth
          sx={{ mt: 2 }}
          onClick={handleUpdate}
        >
          Update Profile
        </Button>

      </Paper>
    </Box>
  );
};

export default FacultyProfile;