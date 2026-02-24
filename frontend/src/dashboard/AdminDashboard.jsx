import React, { useEffect, useState } from "react";
import {
  Box,
  Grid,
  Paper,
  Typography,
  Button
} from "@mui/material";

import Layout from "../components/Layout";
import API from "../api/api";

const AdminDashboard = () => {

  const [users, setUsers] = useState([]);
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const u = await API.get("/users");
    const c = await API.get("/complaints");

    setUsers(u.data);
    setComplaints(c.data);
  };

  return (
    <>
      <Typography variant="h4" mb={3}>
        Admin Dashboard
      </Typography>

      <Grid container spacing={3}>

        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6">Total Users</Typography>
            <Typography variant="h3">{users.length}</Typography>
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6">Total Complaints</Typography>
            <Typography variant="h3">{complaints.length}</Typography>
          </Paper>
        </Grid>

      </Grid>
    </>
  );
};

export default AdminDashboard;
