import React, { useEffect, useState } from "react";
import {
  Typography,
  Paper,
  Grid,
  Button,
  Box,
  CircularProgress,
  Avatar,
  IconButton,
  Menu,
  MenuItem,
  ListItemIcon,
  Divider,
  Container,
  Tooltip
} from "@mui/material";

// Icons
import AddIcon from "@mui/icons-material/Add";
import VisibilityIcon from "@mui/icons-material/Visibility";
import ReportProblemIcon from "@mui/icons-material/ReportProblem";
import HomeWorkIcon from "@mui/icons-material/HomeWork";
import Logout from "@mui/icons-material/Logout";
import EditIcon from "@mui/icons-material/Edit";
import AssessmentIcon from "@mui/icons-material/Assessment";

import API from "../api/api";
import { useNavigate } from "react-router-dom";

const FacultyDashboard = () => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Menu State
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const navigate = useNavigate();
  
  // User Data from LocalStorage
  const userId = localStorage.getItem("userId");
  const userName = localStorage.getItem("name") || "Faculty Member";
  const userEmail = localStorage.getItem("email") || "Not Available";

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await API.get(`/complaints/user/${userId}`);
      setComplaints(res.data);
    } catch (err) {
      console.error("Error fetching complaints:", err);
    } finally {
      setLoading(false);
    }
  };

  // Menu Handlers
  const handleOpenMenu = (event) => setAnchorEl(event.currentTarget);
  const handleCloseMenu = () => setAnchorEl(null);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const cardStyle = {
    p: 3,
    textAlign: "center",
    borderRadius: 4,
    height: "100%",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    border: "1px solid #e2e8f0",
    transition: "all 0.3s ease",
    "&:hover": {
      transform: "translateY(-5px)",
      boxShadow: "0 10px 20px rgba(0,0,0,0.05)",
      borderColor: "#38bdf8"
    },
  };

  return (
    <Container maxWidth="lg" sx={{ pt: 6, pb: 6 }}> 
      
      {/* Header Section */}
      <Box sx={{ mb: 6, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Box>
          <Typography variant="h4" fontWeight={900} color="text.primary" sx={{ mb: 0.5 }}>
            Welcome back, {userName.split(' ')[0]}!
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Manage your JNU estate requests and track housing status.
          </Typography>
        </Box>

        {/* Clickable Avatar */}
        <Tooltip title="Account Settings">
          <IconButton onClick={handleOpenMenu} sx={{ p: 0.5 }}>
            <Avatar 
              sx={{ 
                width: 50, 
                height: 50, 
                bgcolor: "#38bdf8", 
                fontSize: '1.4rem',
                fontWeight: 700,
                boxShadow: '0 4px 12px rgba(56, 189, 248, 0.4)'
              }}
            >
              {userName.charAt(0).toUpperCase()}
            </Avatar>
          </IconButton>
        </Tooltip>
      </Box>

      {/* Profile Dropdown Menu */}
      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleCloseMenu}
        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
        PaperProps={{
          elevation: 4,
          sx: {
            mt: 1.5,
            minWidth: 250,
            borderRadius: 3,
            p: 1,
            '&:before': {
              content: '""',
              display: 'block',
              position: 'absolute',
              top: 0,
              right: 14,
              width: 10,
              height: 10,
              bgcolor: 'background.paper',
              transform: 'translateY(-50%) rotate(45deg)',
              zIndex: 0,
            },
          },
        }}
      >
        <Box sx={{ px: 2, py: 2 }}>
          <Typography variant="subtitle1" fontWeight={800} color="text.primary">
            {userName}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {userEmail}
          </Typography>
        </Box>
        
        <Divider sx={{ my: 1 }} />
        
        <MenuItem onClick={() => { handleCloseMenu(); navigate("/faculty/profile"); }}>
          <ListItemIcon>
            <EditIcon fontSize="small" color="primary" />
          </ListItemIcon>
          <Typography variant="body2" fontWeight={500}>Update Profile</Typography>
        </MenuItem>

        <MenuItem onClick={handleLogout} sx={{ color: '#ef4444' }}>
          <ListItemIcon>
            <Logout fontSize="small" sx={{ color: '#ef4444' }} />
          </ListItemIcon>
          <Typography variant="body2" fontWeight={500}>Logout</Typography>
        </MenuItem>
      </Menu>

      {loading ? (
        <Box sx={{ display: "flex", justifyContent: "center", py: 10 }}>
          <CircularProgress thickness={5} sx={{ color: "#38bdf8" }} />
        </Box>
      ) : (
        <Grid container spacing={3}>
          {/* Stats Card */}
          <Grid item xs={12} sm={6} md={3}>
            <Paper sx={cardStyle}>
              <AssessmentIcon sx={{ fontSize: 40, color: "#38bdf8", mb: 1 }} />
              <Typography variant="overline" fontWeight={700} color="text.secondary">
                Total Complaints
              </Typography>
              <Typography variant="h3" fontWeight={900} color="text.primary">
                {complaints.length}
              </Typography>
            </Paper>
          </Grid>

          {/* New Complaint */}
          <Grid item xs={12} sm={6} md={3}>
            <Paper sx={{ ...cardStyle, bgcolor: "#f0f9ff" }}>
              <ReportProblemIcon sx={{ fontSize: 40, color: "#0ea5e9", mb: 1 }} />
              <Typography variant="h6" fontWeight={700} color="text.primary" sx={{ mb: 2 }}>
                Need Help?
              </Typography>
              <Button
                variant="contained"
                fullWidth
                startIcon={<AddIcon />}
                onClick={() => navigate("/add-complaint")}
                sx={{ bgcolor: "secondary.main", borderRadius: 2, textTransform: "none", fontWeight: 700 }}
              >
                New Complaint
              </Button>
            </Paper>
          </Grid>

          {/* Residence Form */}
          <Grid item xs={12} sm={6} md={3}>
            <Paper sx={cardStyle}>
              <HomeWorkIcon sx={{ fontSize: 40, color: "#64748b", mb: 1 }} />
              <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                Housing
              </Typography>
              <Button
                variant="outlined"
                fullWidth
                onClick={() => navigate("/faculty/residence-request")}
                sx={{ borderRadius: 2, textTransform: "none", fontWeight: 700 }}
              >
                Residence Form
              </Button>
            </Paper>
          </Grid>

          {/* Tracking */}
          <Grid item xs={12} sm={6} md={3}>
            <Paper sx={cardStyle}>
              <VisibilityIcon sx={{ fontSize: 40, color: "#94a3b8", mb: 1 }} />
              <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                Tracking
              </Typography>
              <Button
                variant="outlined"
                fullWidth
                onClick={() => navigate("/complaints")}
                sx={{ borderRadius: 2, textTransform: "none", fontWeight: 700 }}
              >
                View Status
              </Button>
            </Paper>
          </Grid>
        </Grid>
      )}
    </Container>
  );
};

export default FacultyDashboard;