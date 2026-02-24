import React, { useContext } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  IconButton,
  Avatar,
  Tooltip,
  Divider
} from "@mui/material";

import LogoutIcon from "@mui/icons-material/Logout";
import LoginIcon from "@mui/icons-material/Login";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import ApartmentIcon from "@mui/icons-material/Apartment"; // Added a logo icon
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";

import { Link, useNavigate, useLocation } from "react-router-dom";
import { useTheme } from "@mui/material/styles";
import { ColorModeContext } from "../colorTheme";

const Header = () => {
  const theme = useTheme();
  const colorMode = useContext(ColorModeContext);
  const role = localStorage.getItem("role");
  const isLoggedIn = !!role;
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  // Helper to highlight active link
  const isActive = (path) => location.pathname === path;

  const navBtnStyle = (path) => ({
    color: isActive(path) ? "#38bdf8" : "#f1f5f9",
    fontWeight: isActive(path) ? 700 : 500,
    textTransform: "none",
    fontSize: "0.95rem",
    "&:hover": {
      backgroundColor: "rgba(255, 255, 255, 0.08)",
      color: "#38bdf8",
    },
  });

  return (
    <AppBar 
      position="sticky" 
      elevation={0}
      sx={{ 
        bgcolor: "#0f172a", // Deeper navy for a premium look
        borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
        backdropFilter: "blur(8px)", // Glassmorphism effect
      }}
    >
      <Toolbar sx={{ justifyContent: "space-between" }}>
        
        {/* Brand/Logo Section */}
        <Box 
          sx={{ 
            display: "flex", 
            alignItems: "center", 
            textDecoration: "none", 
            color: "inherit",
            gap: 1.5
          }}
        >
          <Avatar sx={{ bgcolor: "#38bdf8", width: 35, height: 35 }}>
            <ApartmentIcon />
          </Avatar>
          <Typography
            variant="h6"
            noWrap
            sx={{
              fontWeight: 800,
              letterSpacing: "-0.5px",
              background: "linear-gradient(90deg, #fff, #94a3b8)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            ESTATE MS
          </Typography>
        </Box>

        {/* Navigation Actions */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          {/* Home visible for everyone */}
          <Button
            component={Link}
            to="/"
            sx={navBtnStyle("/")}
          >
            Home
          </Button>

          {isLoggedIn ? (
            <>
              <Button
                component={Link}
                to={role === "admin" ? "/admin" : "/faculty"}
                sx={navBtnStyle(role === "admin" ? "/admin" : "/faculty")}
              >
                {role === "admin" ? "Admin Dashboard" : "Faculty Dashboard"}
              </Button>

              {role === "admin" && (
                <Button
                  component={Link}
                  to="/users"
                  sx={navBtnStyle("/users")}
                >
                  Users
                </Button>
              )}

              <Divider orientation="vertical" flexItem sx={{ mx: 1, bgcolor: "rgba(255,255,255,0.1)" }} />

              <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, ml: 1 }}>
                <Tooltip
                  title={
                    theme.palette.mode === "dark"
                      ? "Switch to light mode"
                      : "Switch to dark mode"
                  }
                >
                  <IconButton
                    onClick={colorMode.toggleColorMode}
                    sx={{
                      color: "#e5e7eb",
                      "&:hover": { bgcolor: "rgba(148, 163, 184, 0.2)" },
                    }}
                  >
                    {theme.palette.mode === "dark" ? (
                      <LightModeIcon fontSize="small" />
                    ) : (
                      <DarkModeIcon fontSize="small" />
                    )}
                  </IconButton>
                </Tooltip>

                <Typography 
                  variant="caption" 
                  sx={{ 
                    bgcolor: "rgba(56, 189, 248, 0.1)", 
                    color: "#38bdf8", 
                    px: 1.5, 
                    py: 0.5, 
                    borderRadius: 2,
                    fontWeight: 700,
                    fontSize: "0.7rem"
                  }}
                >
                  {role?.toUpperCase()}
                </Typography>

                <Tooltip title="Logout">
                  <IconButton 
                    onClick={handleLogout}
                    sx={{ 
                      color: "#94a3b8", 
                      "&:hover": { color: "#ef4444", bgcolor: "rgba(239, 68, 68, 0.1)" } 
                    }}
                  >
                    <LogoutIcon fontSize="small" />
                  </IconButton>
                </Tooltip>
              </Box>
            </>
          ) : (
            <>
              <Tooltip
                title={
                  theme.palette.mode === "dark"
                    ? "Switch to light mode"
                    : "Switch to dark mode"
                }
              >
                <IconButton
                  onClick={colorMode.toggleColorMode}
                  sx={{
                    color: "#f1f5f9",
                    mr: 1,
                    "&:hover": { bgcolor: "rgba(148, 163, 184, 0.2)" },
                  }}
                >
                  {theme.palette.mode === "dark" ? (
                    <LightModeIcon fontSize="small" />
                  ) : (
                    <DarkModeIcon fontSize="small" />
                  )}
                </IconButton>
              </Tooltip>

              <Button
                startIcon={<LoginIcon />}
                component={Link}
                to="/login"
                sx={{ color: "#f1f5f9", textTransform: "none" }}
              >
                Login
              </Button>
              <Button
                variant="contained"
                startIcon={<PersonAddIcon />}
                component={Link}
                to="/signup"
                sx={{ 
                  bgcolor: "#38bdf8", 
                  textTransform: "none",
                  fontWeight: 600,
                  "&:hover": { bgcolor: "#0ea5e9" }
                }}
              >
                Faculty Signup
              </Button>
            </>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;