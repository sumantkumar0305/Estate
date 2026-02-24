import React, { useEffect, useState } from "react";
import {
  Typography,
  Grid,
  Paper,
  Box,
  CircularProgress,
} from "@mui/material";

import Layout from "../components/Layout";
import API from "../api/api";

const StatCard = ({ title, value }) => (
  <Paper
    sx={{
      p: 3,
      borderRadius: 4,
      border: "1px solid #e2e8f0",
      boxShadow: "0 4px 6px rgba(0,0,0,0.05)",
    }}
  >
    <Typography variant="overline" color="text.secondary">
      {title}
    </Typography>

    <Typography variant="h3" fontWeight={800}>
      {value}
    </Typography>
  </Paper>
);

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await API.get("/admin/stats");
      setStats(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Typography variant="h4" fontWeight={800} mb={3}>
        Admin Dashboard
      </Typography>

      {loading ? (
        <Box sx={{ display: "flex", justifyContent: "center", py: 10 }}>
          <CircularProgress />
        </Box>
      ) : (
        <>
          <Grid container spacing={3}>
            <Grid item xs={12} md={4}>
              <StatCard title="Total Users" value={stats.totalUsers} />
            </Grid>

            <Grid item xs={12} md={4}>
              <StatCard
                title="Total Complaints"
                value={stats.totalComplaints}
              />
            </Grid>

            <Grid item xs={12} md={4}>
              <StatCard
                title="Pending Complaints"
                value={stats.pendingComplaints}
              />
            </Grid>

            <Grid item xs={12} md={4}>
              <StatCard
                title="Resolved Complaints"
                value={stats.resolvedComplaints}
              />
            </Grid>

            <Grid item xs={12} md={4}>
              <StatCard
                title="Available Houses"
                value={stats.availableHouses}
              />
            </Grid>
          </Grid>

          {/* Recent Complaints */}
          <Box mt={5}>
            <Typography variant="h6" mb={2}>
              Recent Complaints
            </Typography>

            {stats.recentComplaints.map((c) => (
              <Paper
                key={c.id}
                sx={{
                  p: 2,
                  mb: 2,
                  borderRadius: 3,
                  border: "1px solid #e2e8f0",
                }}
              >
                <Typography fontWeight={600}>{c.title}</Typography>
                <Typography variant="body2" color="text.secondary">
                  {c.description}
                </Typography>
                <Typography variant="caption">
                  Status: {c.status}
                </Typography>
              </Paper>
            ))}
          </Box>
        </>
      )}
    </>
  );
};

export default AdminDashboard;
