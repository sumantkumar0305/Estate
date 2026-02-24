import React, { useState } from "react";
import {
  Box,
  Paper,
  TextField,
  Button,
  Typography,
  Alert,
  Link,
  useTheme,
  Container
} from "@mui/material";

import API from "../api/api";
import { useNavigate } from "react-router-dom";

const Signup = () => {

  const theme = useTheme();
  const navigate = useNavigate();

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.name || !form.email || !form.password) {
      setError("All fields are required");
      return;
    }

    if (form.password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    try {
      setLoading(true);

      const res = await API.post("/signup", form);

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("userId", res.data.user.id);
      localStorage.setItem("role", res.data.user.role);

      navigate("/");

    } catch (err) {

      setError(
        err.response?.data?.message ||
        "Signup failed. Please try again."
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",

        background:
          theme.palette.mode === "light"
            ? "linear-gradient(135deg, #e0f2fe, #f8fafc)"
            : "linear-gradient(135deg, #020617, #0f172a)",

        transition: "all 0.4s ease",
      }}
    >
      <Container maxWidth="sm">

        <Paper
          elevation={10}
          sx={{
            p: 4,
            borderRadius: 4,

            backdropFilter: "blur(10px)",

            background:
              theme.palette.mode === "light"
                ? "rgba(255,255,255,0.8)"
                : "rgba(15,23,42,0.8)",

            color: theme.palette.text.primary,
          }}
        >

          <Typography
            variant="h4"
            fontWeight="bold"
            align="center"
            gutterBottom
          >
            Create Account
          </Typography>

          <Typography
            variant="body2"
            align="center"
            sx={{ mb: 3, color: "text.secondary" }}
          >
            Signup to access your dashboard
          </Typography>

          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          <form onSubmit={handleSignup}>

            <TextField
              fullWidth
              label="Full Name"
              name="name"
              margin="normal"
              value={form.name}
              onChange={handleChange}
            />

            <TextField
              fullWidth
              label="Email"
              name="email"
              type="email"
              margin="normal"
              value={form.email}
              onChange={handleChange}
            />

            <TextField
              fullWidth
              label="Password"
              name="password"
              type="password"
              margin="normal"
              value={form.password}
              onChange={handleChange}
            />

            <Button
              fullWidth
              variant="contained"
              size="large"
              sx={{
                mt: 3,
                py: 1.5,
                fontWeight: "bold",
                borderRadius: 2,
                textTransform: "none",
              }}
              type="submit"
              disabled={loading}
            >
              {loading ? "Creating Account..." : "Sign Up"}
            </Button>

            <Typography align="center" sx={{ mt: 2 }}>
              Already have an account?{" "}
              <Link
                component="button"
                onClick={() => navigate("/login")}
                underline="hover"
                sx={{ fontWeight: "bold" }}
              >
                Login
              </Link>
            </Typography>

          </form>

        </Paper>

      </Container>
    </Box>
  );
};

export default Signup;